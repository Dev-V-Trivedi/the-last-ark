const systemCards = [
  {
    title: 'Core Style Families',
    bullets: [
      'Damage-reduction sheets (Hornet, Apocalypse, Avenger, Athena, Odin, Void, Imperial) center on Interception, Last Stand, Crit Mitigation, and Electronic Countermeasure.',
      'Burst/effect sheets (JFK, Eternal Dreamland, Golden USS America, Death, Pumpkin, Agares, Helios) prioritize Crit pressure, Sunder, and damage conversion.',
      'Dodge/hybrid sheets (Lincoln, Mist, Knight, Zeus, NYX) are threshold-based builds where stat allocation discipline is critical.'
    ]
  },
  {
    title: 'Aircraft Chain Logic',
    bullets: [
      'Frequent opening pattern: Dispel enemy buffs, apply Corrosion/Overawe or hit reduction, then layer burn/biological payloads.',
      'Warship-oriented defensive chains repeatedly include Purify, Barrier, Repair, Reflection, and Reload-based tempo control.',
      'Sheet recommendations often specify slot order because effect timing changes final output.'
    ]
  },
  {
    title: 'Mastery And Chip Discipline',
    bullets: [
      'Common mastery pool across sheets includes Dispel, Burn, Biological Missile, Purify, Barrier, Shield, EMI, Reload, and Sunder.',
      'Multiple pages explicitly warn against duplicate utility stacking across aircraft, submarines, and chips.',
      'Treat chips as gap fillers for carrier core requirements such as Defense, Speed, Dodge, or Additional Injury.'
    ]
  },
  {
    title: 'Counterplay Priorities',
    bullets: [
      'Against aircraft-heavy pressure: prioritize anti-air, interception, and buff-denial (countermeasure-focused carriers).',
      'Against high-crit burst lines: move to Crit Mitigation plus Last Stand shells and defensive chain timing.',
      'Against tanky warship walls: emphasize Sunder, Corrosion, and conversion carriers that scale attack from speed or crit stats.'
    ]
  }
];

const buffRows = [
  'Repair, Last Stand, Hawkeye, Charge, Stimulant, Lifesteal, Bulletproof Coating',
  'Urgent Support, Phantom, Purify, Precise Strike, Reflection Coating, Reload, Shield',
  'Barrier, Boost Morale, Flare, Restrain, EMI, Corrosion, Sunder, Dispel',
  'Heat-Seeking Guidance, Electronic Jamming, Biochemical Missile, Burn'
];

const webshopUrl = 'https://wepay.sgamez.com/';

export default function StrategyPage() {
  return (
    <main className="content-page">
      <section className="page-hero">
        <p className="kicker">Strategy Hub</p>
        <h1>Carrier Systems, Mastery, Buffs, And Counterplay</h1>
        <p>
          This page turns the spreadsheet strategy material into website-ready content for players who want to understand
          the game’s deeper systems. It is organized for scanning, not for overwhelming the visitor with raw tables.
        </p>
        <div className="page-actions">
          <a className="btn btn-primary" href="/">Back Home</a>
          <a className="btn btn-secondary" href="/carrier">Carrier Guide</a>
          <a className="btn btn-secondary" href={webshopUrl} target="_blank" rel="noreferrer">Webshop</a>
        </div>
      </section>

      <section className="info-grid">
        {systemCards.map((card) => (
          <article className="info-card" key={card.title}>
            <h3>{card.title}</h3>
            <ul>
              {card.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="page-hero" style={{ marginTop: '18px' }}>
        <p className="kicker">Buff Reference</p>
        <h2>Battle Buffs And Debuffs Shape Every Fleet</h2>
        <p>
          The workbook repeatedly uses these as the decisive status layers for build identity and matchup control. This is
          the exact ecosystem that determines whether a fleet survives long enough to convert damage.
        </p>
        <div className="tag-row">
          {buffRows.map((item) => (
            <span className="tag" key={item}>
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="info-grid">
        <article className="info-card">
          <h3>Formation Rules From The Setup Sheets</h3>
          <ul>
            <li>Warship-heavy lines rely on sustained mitigation loops: Purify, Barrier, Repair, Counterattack Armor, and Last Stand.</li>
            <li>Aircraft-heavy lines win by speed and opening pressure: Dispel first, then damage amplification, then burn/biological finish.</li>
            <li>Submarines are used to patch missing core stats (Defense, Speed, Dodge, Anti-counter) before adding extra utility.</li>
            <li>Mastery/chip selection should adapt by opponent type, not by one static template.</li>
          </ul>
        </article>
        <article className="info-card">
          <h3>Style-To-Stat Mapping</h3>
          <ul>
            <li>Damage Reduction: Interception, Last Stand, Crit Mitigation, Electronic Countermeasure.</li>
            <li>Burst: Crit, Crit Multipliers, Amplify Crit Damage, Sunder, and Accuracy support.</li>
            <li>Dodge: hard investment in Dodge Rate with careful attribute pruning to avoid waste.</li>
            <li>Effect/Conversion: carriers that transform speed/crit/base stats into broader attack-defense scaling.</li>
          </ul>
        </article>
      </section>
    </main>
  );
}
