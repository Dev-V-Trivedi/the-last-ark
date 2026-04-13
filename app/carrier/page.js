import { readFile } from 'node:fs/promises';
import path from 'node:path';
import * as xlsx from 'xlsx';
import CarrierGuideExplorer from './CarrierGuideExplorer';

const webshopUrl = 'https://wepay.sgamez.com/';
const workbookPath = path.join(process.cwd(), 'BW_Carrier_Database.xlsx');
const fallbackMarkdownPath = path.join(process.cwd(), 'graphify-out', 'converted', 'Carrier Setup Tips - Battle Warship_2ad57a18.md');

function normalizeText(value) {
  return String(value ?? '')
    .replace(/\|/g, ' ')
    .replace(/[^\x00-\x7F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function rowText(row) {
  return row.map((cell) => normalizeText(cell)).filter(Boolean).join(' | ').trim();
}

function compactRow(row) {
  return row.map((cell) => normalizeText(cell));
}

function hasEnglishLetters(value) {
  return /[A-Za-z]/.test(normalizeText(value));
}

function stripPrefix(text, prefixPattern) {
  return normalizeText(text).replace(prefixPattern, '').trim();
}

function parseAdvantage(text) {
  const result = {
    potential: '',
    coreAdvantage: '',
    coreMechanism: '',
    combatRole: '',
    traits: ''
  };

  for (const part of String(text || '').split(' | ')) {
    const value = normalizeText(part);
    if (!value) {
      continue;
    }

    if (/Amazing Limit:/i.test(value) || /Massive Potential:/i.test(value)) {
      result.potential = stripPrefix(value, /^.*?(Amazing Limit:|Massive Potential:)\s*/i);
    }

    if (/Core Advantage:/i.test(value) || /Core Advantages:/i.test(value)) {
      result.coreAdvantage = stripPrefix(value, /^.*?(Core Advantage:|Core Advantages:)\s*/i);
    }

    if (/Core Mechanism:/i.test(value)) {
      result.coreMechanism = stripPrefix(value, /^.*?Core Mechanism:\s*/i);
    }

    if (/Combat Role:/i.test(value) || /Battle Position:/i.test(value) || /Battle Positioning:/i.test(value)) {
      result.combatRole = stripPrefix(value, /^.*?(Combat Role:|Battle Position:|Battle Positioning:)\s*/i);
    }

    if (/Carrier Traits/i.test(value) || /Traits Decision:/i.test(value)) {
      result.traits = stripPrefix(value, /^.*?(Carrier Traits[^:]*:|Traits Decision:)\s*/i);
    }
  }

  return result;
}

function parsePowerSnapshot(text) {
  return String(text || '')
    .split(' | ')
    .map((part) => normalizeText(part))
    .filter(Boolean)
    .map((part) => {
      const match = part.match(/^(Aircraft Fleet Power|Warship Fleet Power|Aircraft Power|Warship Power|Power)\s*:\s*(.+)$/i);
      if (!match) {
        return null;
      }

      const rating = (match[2].match(/★+/)?.[0] || match[2]).trim();
      return {
        label: match[1],
        rating
      };
    })
    .filter(Boolean);
}

function isSectionHeader(text) {
  const value = normalizeText(text).toLowerCase();
  return (
    /advantage/i.test(value) ||
    /equipment/i.test(value) ||
    /aircraft formation/i.test(value) ||
    /uav/i.test(value) ||
    /submarines?/i.test(value) ||
    /chips?/i.test(value) ||
    /robots?/i.test(value) ||
    /ciws/i.test(value) ||
    /energy shield/i.test(value) ||
    /tactical devices?/i.test(value) ||
    /genius assignments?/i.test(value) ||
    /mastery options?/i.test(value) ||
    /sea monster recommendations?/i.test(value) ||
    /notes?/i.test(value)
  );
}

function sectionKeyForHeader(text) {
  const value = normalizeText(text).toLowerCase();

  if (/equipment.*aircraft fleet/i.test(value)) return 'equipmentAircraft';
  if (/equipment.*warship fleet/i.test(value)) return 'equipmentWarship';
  if (/aircraft formation/i.test(value)) return 'aircraftFormation';
  if (/uav/i.test(value)) return 'uav';
  if (/submarines?/i.test(value)) return 'submarines';
  if (/chips?/i.test(value)) return 'chips';
  if (/robots?/i.test(value)) return 'robots';
  if (/ciws/i.test(value) || /energy shield/i.test(value) || /tactical devices?/i.test(value)) return 'devices';
  if (/genius assignments?/i.test(value)) return 'genius';
  if (/mastery options?/i.test(value)) return 'mastery';
  if (/sea monster recommendations?/i.test(value)) return 'seaMonster';
  if (/notes?/i.test(value)) return 'notes';

  return '';
}

function parseSheet(sheetName, sheetRows) {
  const rows = sheetRows.map((row) => compactRow(row));
  const nonEmptyRows = rows.filter((row) => row.some((cell) => cell));

  if (!nonEmptyRows.length) {
    return null;
  }

  const titleRow = rowText(nonEmptyRows[0]);
  const powerRow = rowText(nonEmptyRows[1] || []);
  const advantageRow = nonEmptyRows.find((row) => rowText(row).includes('Core Advantage:')) || [];
  const advantageText = rowText(advantageRow);
  const style = normalizeText(titleRow.split('·').slice(1).join('·') || titleRow);

  const guide = {
    name: normalizeText(sheetName),
    title: titleRow,
    style: style || normalizeText(sheetName),
    powerSnapshot: parsePowerSnapshot(powerRow),
    advantage: parseAdvantage(advantageText),
    summaryText: advantageText,
    equipmentAircraft: [],
    equipmentWarship: [],
    aircraftFormation: [],
    wingman: '',
    uav: [],
    submarines: [],
    chips: [],
    robots: [],
    devices: [],
    genius: [],
    mastery: '',
    seaMonster: [],
    notes: []
  };

  let currentSection = '';
  let currentFleet = '';

  for (const row of nonEmptyRows.slice(2)) {
    const text = rowText(row);
    if (!text) {
      continue;
    }

    if (/^core advantage:/i.test(text) || /^amazing limit:/i.test(text) || /^core mechanism:/i.test(text) || /^battle position:/i.test(text) || /^carrier traits/i.test(text)) {
      continue;
    }

    const sectionKey = isSectionHeader(text) ? sectionKeyForHeader(text) : '';
    if (sectionKey) {
      currentSection = sectionKey;
      currentFleet = '';
      continue;
    }

    const cells = row;
    const compactCells = cells.filter(Boolean);

    if (currentSection === 'equipmentAircraft' || currentSection === 'equipmentWarship') {
      if (/^slot$/i.test(cells[0] || '') || /^recommended item$/i.test(cells[1] || '') || /^alternatives$/i.test(cells[2] || '')) {
        continue;
      }

      if (compactCells.length >= 4) {
        const [slot, item, alternatives, effect] = compactCells;
        guide[currentSection].push({ slot, item, alternatives, effect });
      }

      continue;
    }

    if (currentSection === 'aircraftFormation') {
      if (/^fleet$/i.test(cells[0] || '') || /^aircraft$/i.test(cells[1] || '') || /^role/i.test(cells[2] || '')) {
        continue;
      }

      if (/^wingman$/i.test(cells[0] || '')) {
        guide.wingman = normalizeText(cells[1] || row.slice(1).join(' '));
        continue;
      }

      if ((cells[0] && /Aircraft Fleet|Warship Fleet/i.test(cells[0])) && cells[1] && cells[2]) {
        currentFleet = cells[0];
        guide.aircraftFormation.push({ fleet: currentFleet, aircraft: cells[1], role: cells[2] });
        continue;
      }

      if (currentFleet && cells[0] && cells[1] && !cells[2]) {
        guide.aircraftFormation.push({ fleet: currentFleet, aircraft: cells[0], role: cells[1] });
        continue;
      }

      if (currentFleet && cells[0] && cells[1] && cells[2]) {
        guide.aircraftFormation.push({ fleet: currentFleet, aircraft: cells[0], role: cells[1] });
        continue;
      }

      continue;
    }

    if (currentSection === 'uav') {
      if (/uav/i.test(text) && compactCells.length === 1) {
        guide.uav.push(...text.split(',').map((item) => normalizeText(item)).filter(Boolean));
      }
      continue;
    }

    if (currentSection === 'submarines') {
      if (/note/i.test(text)) {
        guide.notes.push(text.replace(/^Note:?\s*/i, ''));
        continue;
      }

      if (/high-tier/i.test(text)) {
        guide.submarines.push({ label: 'High-Tier', value: normalizeText(cells[1] || cells.slice(1).join(' ')) });
        continue;
      }

      if (/budget|low/i.test(text)) {
        guide.submarines.push({ label: 'Budget / Low-Tier', value: normalizeText(cells[1] || cells.slice(1).join(' ')) });
        continue;
      }

      if (/alternative/i.test(text)) {
        guide.submarines.push({ label: 'Alternative', value: normalizeText(cells[1] || cells.slice(1).join(' ')) });
      }

      continue;
    }

    if (currentSection === 'chips') {
      if (/chip type/i.test(text)) {
        continue;
      }

      guide.chips.push(text.replace(/^•\s*/i, '').trim());
      continue;
    }

    if (currentSection === 'robots') {
      if (/robot name/i.test(text)) {
        continue;
      }

      if (compactCells.length >= 2) {
        guide.robots.push({ name: compactCells[0], effect: compactCells.slice(1).join(' ') });
      }

      continue;
    }

    if (currentSection === 'devices') {
      if (compactCells.length >= 2 && (/^ciws$/i.test(cells[0] || '') || /^energy shield$/i.test(cells[0] || '') || /^tactical device$/i.test(cells[0] || '') || /^device$/i.test(cells[0] || ''))) {
        guide.devices.push({ label: compactCells[0], item: compactCells.slice(1).join(' ') });
      }

      continue;
    }

    if (currentSection === 'genius') {
      if (/location/i.test(text) || /geniuses to assign/i.test(text)) {
        continue;
      }

      if (compactCells.length >= 2) {
        guide.genius.push({ location: compactCells[0], geniuses: compactCells.slice(1).join(' ') });
      }

      continue;
    }

    if (currentSection === 'mastery') {
      if (/core mastery options/i.test(text)) {
        guide.mastery = text.replace(/^Core Mastery Options:\s*/i, '');
      } else if (!guide.mastery) {
        guide.mastery = text;
      }

      continue;
    }

    if (currentSection === 'seaMonster') {
      if (compactCells.length >= 2) {
        guide.seaMonster.push({
          label: compactCells[0].replace(/^⭐\s*/, '').trim(),
          value: compactCells.slice(1).join(' ')
        });
      }

      continue;
    }

    if (currentSection === 'notes') {
      guide.notes.push(text);
    }
  }

  return guide;
}

function parseWorkbook(filePath) {
  const workbook = xlsx.readFile(filePath, { cellText: true, cellDates: false });

  return workbook.SheetNames
    .filter((sheetName) => sheetName !== '📋 INDEX')
    .map((sheetName) => {
      const worksheet = workbook.Sheets[sheetName];
      const rows = xlsx.utils.sheet_to_json(worksheet, { header: 1, raw: false, defval: '' });
      return parseSheet(sheetName, rows);
    })
    .filter(Boolean);
}

async function parseFallbackMarkdown() {
  const markdown = await readFile(fallbackMarkdownPath, 'utf8');

  return markdown
    .split('## Sheet:')
    .slice(1)
    .map((chunk) => {
      const [firstLine, ...rest] = chunk.split('\n');
      return {
        name: normalizeText(firstLine),
        title: normalizeText(firstLine),
        style: normalizeText(firstLine),
        powerSnapshot: [],
        advantage: { potential: '', coreAdvantage: '', coreMechanism: '', combatRole: '', traits: '' },
        summaryText: normalizeText(rest.slice(0, 15).join(' ')),
        equipmentAircraft: [],
        equipmentWarship: [],
        aircraftFormation: [],
        wingman: '',
        uav: [],
        submarines: [],
        chips: [],
        robots: [],
        devices: [],
        genius: [],
        mastery: '',
        seaMonster: [],
        notes: []
      };
    })
    .filter((guide) => guide.name);
}

async function getCarrierGuides() {
  try {
    const guides = parseWorkbook(workbookPath);
    if (guides.length > 0) {
      return guides;
    }
  } catch {
    try {
      const fallbackGuides = await parseFallbackMarkdown();
      if (fallbackGuides.length > 0) {
        return fallbackGuides;
      }
    } catch {
      // Fall through to the minimal placeholder.
    }
  }

  return [
    {
      name: 'USS Hornet',
      title: 'USS Hornet',
      style: 'DMG Reduction Style USS Hornet',
      powerSnapshot: [
        { label: 'Aircraft Fleet Power', rating: '★★★★★ (5-Star)' },
        { label: 'Warship Fleet Power', rating: '★★★★★ (5-Star)' }
      ],
      advantage: {
        potential: 'Ultimate Interception and Sunder Ability',
        coreAdvantage: 'Ultimate Interception and Sunder Ability',
        coreMechanism: 'Reduces enemy Crit Rate and reinforces anti-crit pressure',
        combatRole: 'Mid-High End Version of DMG Reduction Style Aircraft Carrier',
        traits: 'Focus on Overall Sunder, Interception, Defense'
      },
      summaryText: 'Fallback guide loaded.',
      equipmentAircraft: [],
      equipmentWarship: [],
      aircraftFormation: [],
      wingman: '',
      uav: [],
      submarines: [],
      chips: [],
      robots: [],
      devices: [],
      genius: [],
      mastery: '',
      seaMonster: [],
      notes: []
    }
  ];
}

export default async function CarrierPage() {
  const guides = await getCarrierGuides();

  return (
    <main className="content-page">
      <section className="page-hero">
        <p className="kicker">Carrier Setup Guide</p>
        <h1>Pick A Carrier And View Its Workbook-Derived Setup</h1>
        <p>
          This guide reads directly from BW_Carrier_Database.xlsx. Choose a carrier to see parsed advantage text,
          power snapshot, equipment tables, aircraft setup, UAVs, submarines, chips, genius assignments, and sea monster
          recommendations.
        </p>
        <div className="page-actions">
          <a className="btn btn-primary" href="/">Back Home</a>
          <a className="btn btn-secondary" href="/strategy">Open Strategy Hub</a>
          <a className="btn btn-secondary" href={webshopUrl} target="_blank" rel="noreferrer">Webshop</a>
        </div>
      </section>

      <CarrierGuideExplorer guides={guides} />

      <section className="page-hero" style={{ marginTop: '18px' }}>
        <p className="kicker">Source Coverage</p>
        <h2>{guides.length} Carrier Sheets Parsed</h2>
        <p>
          Source: BW_Carrier_Database.xlsx. The parser reads the workbook tables directly, so the UI should always stay
          aligned with the updated carrier database.
        </p>
      </section>
    </main>
  );
}
