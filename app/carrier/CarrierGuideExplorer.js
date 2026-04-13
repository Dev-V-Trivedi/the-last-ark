'use client';

import { useMemo, useState } from 'react';

function toEnglishText(value) {
  return String(value || '')
    .replace(/[^\x00-\x7F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hasEnglishLetters(value) {
  return /[A-Za-z]/.test(value);
}

function valueOrPlaceholder(value) {
  const normalized = toEnglishText(value);
  return normalized && normalized !== '—' ? normalized : 'Not specified';
}

function tableValue(value) {
  return valueOrPlaceholder(value);
}

function SimpleTable({ columns, rows, emptyMessage }) {
  if (!rows.length) {
    return <p>{emptyMessage}</p>;
  }

  return (
    <div className="table-wrap">
      <table className="guide-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={`${columns.join('-')}-${index}`}>
              {Object.values(row).map((cell, cellIndex) => (
                <td key={cellIndex}>{tableValue(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BadgeList({ items, emptyMessage }) {
  if (!items.length) {
    return <p>{emptyMessage}</p>;
  }

  return (
    <div className="tag-row">
      {items.map((item) => (
        <span className="tag" key={item}>
          {valueOrPlaceholder(item)}
        </span>
      ))}
    </div>
  );
}

function parseGuideData(guides) {
  return guides
    .map((guide) => ({
      ...guide,
      name: toEnglishText(guide.name),
      title: toEnglishText(guide.title),
      style: toEnglishText(guide.style),
      summaryText: toEnglishText(guide.summaryText),
      wingman: toEnglishText(guide.wingman),
      mastery: toEnglishText(guide.mastery),
      notes: (guide.notes || []).map((item) => toEnglishText(item)).filter(Boolean),
      powerSnapshot: (guide.powerSnapshot || []).map((item) => ({
        label: toEnglishText(item.label),
        rating: toEnglishText(item.rating)
      })),
      advantage: {
        potential: toEnglishText(guide.advantage?.potential),
        coreAdvantage: toEnglishText(guide.advantage?.coreAdvantage),
        coreMechanism: toEnglishText(guide.advantage?.coreMechanism),
        combatRole: toEnglishText(guide.advantage?.combatRole),
        traits: toEnglishText(guide.advantage?.traits)
      },
      equipmentAircraft: (guide.equipmentAircraft || []).map((row) => ({
        slot: toEnglishText(row.slot),
        item: toEnglishText(row.item),
        alternatives: toEnglishText(row.alternatives),
        effect: toEnglishText(row.effect)
      })),
      equipmentWarship: (guide.equipmentWarship || []).map((row) => ({
        slot: toEnglishText(row.slot),
        item: toEnglishText(row.item),
        alternatives: toEnglishText(row.alternatives),
        effect: toEnglishText(row.effect)
      })),
      aircraftFormation: (guide.aircraftFormation || []).map((row) => ({
        fleet: toEnglishText(row.fleet),
        aircraft: toEnglishText(row.aircraft),
        role: toEnglishText(row.role)
      })),
      uav: (guide.uav || []).map((item) => toEnglishText(item)).filter(Boolean),
      submarines: (guide.submarines || []).map((item) => ({
        label: toEnglishText(item.label),
        value: toEnglishText(item.value)
      })),
      chips: (guide.chips || []).map((item) => toEnglishText(item)).filter(Boolean),
      robots: (guide.robots || []).map((item) => ({
        name: toEnglishText(item.name),
        effect: toEnglishText(item.effect)
      })),
      devices: (guide.devices || []).map((item) => ({
        label: toEnglishText(item.label),
        item: toEnglishText(item.item)
      })),
      genius: (guide.genius || []).map((item) => ({
        location: toEnglishText(item.location),
        geniuses: toEnglishText(item.geniuses)
      })),
      seaMonster: (guide.seaMonster || []).map((item) => ({
        label: toEnglishText(item.label),
        value: toEnglishText(item.value)
      }))
    }))
    .filter((guide) => guide.name && hasEnglishLetters(guide.name))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export default function CarrierGuideExplorer({ guides }) {
  const sortedGuides = useMemo(() => parseGuideData(guides), [guides]);
  const [selectedName, setSelectedName] = useState(sortedGuides[0]?.name || '');

  const activeGuide = useMemo(() => {
    return sortedGuides.find((guide) => guide.name === selectedName) || sortedGuides[0];
  }, [selectedName, sortedGuides]);

  if (!activeGuide) {
    return null;
  }

  return (
    <section className="carrier-guide-shell">
      <div className="page-hero">
        <p className="kicker">Carrier Selector</p>
        <h2>Choose Carrier</h2>
        <div className="carrier-select-wrap">
          <label htmlFor="carrier-sheet-select">Carrier</label>
          <select
            id="carrier-sheet-select"
            className="carrier-select"
            value={activeGuide.name}
            onChange={(event) => setSelectedName(event.target.value)}
          >
            {sortedGuides.map((guide) => (
              <option key={guide.name} value={guide.name}>
                {guide.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="info-grid" style={{ marginTop: '0' }}>
        <article className="info-card">
          <h3>Style</h3>
          <p>{valueOrPlaceholder(activeGuide.style)}</p>
        </article>
        <article className="info-card">
          <h3>Power Snapshot</h3>
          {activeGuide.powerSnapshot.length ? (
            <ul>
              {activeGuide.powerSnapshot.map((entry) => (
                <li key={`${entry.label}-${entry.rating}`}>{`${valueOrPlaceholder(entry.label)}: ${valueOrPlaceholder(entry.rating)}`}</li>
              ))}
            </ul>
          ) : (
            <p>Not specified</p>
          )}
        </article>
        <article className="info-card">
          <h3>Core Advantage</h3>
          <p>{valueOrPlaceholder(activeGuide.advantage.coreAdvantage)}</p>
        </article>
        <article className="info-card">
          <h3>Potential</h3>
          <p>{valueOrPlaceholder(activeGuide.advantage.potential)}</p>
        </article>
        <article className="info-card">
          <h3>Core Mechanism</h3>
          <p>{valueOrPlaceholder(activeGuide.advantage.coreMechanism)}</p>
        </article>
        <article className="info-card">
          <h3>Combat Role</h3>
          <p>{valueOrPlaceholder(activeGuide.advantage.combatRole)}</p>
        </article>
        <article className="info-card">
          <h3>Traits Focus</h3>
          <p>{valueOrPlaceholder(activeGuide.advantage.traits)}</p>
        </article>
        <article className="info-card">
          <h3>Workbook Summary</h3>
          <p>{valueOrPlaceholder(activeGuide.summaryText)}</p>
        </article>
      </div>

      {activeGuide.equipmentAircraft.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Aircraft Equipment</p>
          <SimpleTable
            columns={['Slot', 'Recommended Item', 'Alternatives', 'Effect / Reason']}
            rows={activeGuide.equipmentAircraft}
            emptyMessage="Not specified"
          />
        </section>
      )}

      {activeGuide.equipmentWarship.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Warship Equipment</p>
          <SimpleTable
            columns={['Slot', 'Recommended Item', 'Alternatives', 'Effect / Reason']}
            rows={activeGuide.equipmentWarship}
            emptyMessage="Not specified"
          />
        </section>
      )}

      {activeGuide.aircraftFormation.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Aircraft Formation</p>
          <SimpleTable
            columns={['Fleet', 'Aircraft', 'Role / Function']}
            rows={activeGuide.aircraftFormation}
            emptyMessage="Not specified"
          />
        </section>
      )}

      {activeGuide.wingman && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Wingman</p>
          <h2>Wingman Recommendation</h2>
          <p>{activeGuide.wingman}</p>
        </section>
      )}

      {activeGuide.uav.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">UAV</p>
          <BadgeList items={activeGuide.uav} emptyMessage="Not specified" />
        </section>
      )}

      {activeGuide.submarines.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Submarines</p>
          <SimpleTable
            columns={['Tier', 'Recommended Ships / Notes']}
            rows={activeGuide.submarines}
            emptyMessage="Not specified"
          />
        </section>
      )}

      {activeGuide.chips.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Chips</p>
          <BadgeList items={activeGuide.chips} emptyMessage="Not specified" />
        </section>
      )}

      {activeGuide.robots.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Robots</p>
          <SimpleTable
            columns={['Robot Name', 'Effect']}
            rows={activeGuide.robots}
            emptyMessage="Not specified"
          />
        </section>
      )}

      {activeGuide.devices.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">CIWS / Energy Shield / Tactical Devices</p>
          <SimpleTable
            columns={['Label', 'Item']}
            rows={activeGuide.devices}
            emptyMessage="Not specified"
          />
        </section>
      )}

      {activeGuide.genius.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Genius Assignments</p>
          <SimpleTable
            columns={['Location', 'Geniuses']}
            rows={activeGuide.genius}
            emptyMessage="Not specified"
          />
        </section>
      )}

      {activeGuide.mastery && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Mastery</p>
          <p>{activeGuide.mastery}</p>
        </section>
      )}

      {activeGuide.seaMonster.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Sea Monster Recommendations</p>
          <SimpleTable
            columns={['Tier', 'Recommendations']}
            rows={activeGuide.seaMonster}
            emptyMessage="Not specified"
          />
        </section>
      )}

      {activeGuide.notes.length > 0 && (
        <section className="page-hero" style={{ marginTop: '14px' }}>
          <p className="kicker">Notes</p>
          <ul>
            {activeGuide.notes.map((note) => (
              <li key={note}>{valueOrPlaceholder(note)}</li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}
