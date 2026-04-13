const shopHighlights = [
  'Official webshop URL is now configured and live.',
  'Use this page for top-up bundles, currency packs, or event offers.',
  'Link it from the homepage, carrier guide, and strategy hub.',
  'Keep the call-to-action visible and simple for returning players.'
];

const defaultWebshopUrl = 'https://wepay.sgamez.com/';
const webshopUrl = process.env.NEXT_PUBLIC_WEB_SHOP_URL || defaultWebshopUrl;

export default function WebshopPage() {
  const isEnvConfigured = Boolean(process.env.NEXT_PUBLIC_WEB_SHOP_URL);

  return (
    <main className="content-page">
      <section className="page-hero">
        <p className="kicker">Official Webshop</p>
        <h1>Top Up, Buy Currency, And Push Players To The Storefront</h1>
        <p>
          The official webshop is connected. Use this page as your internal handoff or public bridge to top-ups,
          currency packs, and event offers.
        </p>
        <div className="page-actions">
          <a className="btn btn-primary" href={webshopUrl} target="_blank" rel="noreferrer">
            Open Webshop
          </a>
          <a className="btn btn-secondary" href="/strategy">
            Strategy Hub
          </a>
          <a className="btn btn-secondary" href="/carrier">
            Carrier Guide
          </a>
        </div>
      </section>

      <section className="info-grid">
        <article className="shop-card">
          <h3>What To Link Here</h3>
          <ul>
            {shopHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="shop-card">
          <h3>Current Link Status</h3>
          <p>
            {isEnvConfigured
              ? 'The webshop link is configured through NEXT_PUBLIC_WEB_SHOP_URL.'
              : 'Using the default official webshop URL: https://wepay.sgamez.com/'}
          </p>
          <div className="tag-row">
            <span className="tag">Currency Packs</span>
            <span className="tag">Top-Ups</span>
            <span className="tag">Event Bundles</span>
            <span className="tag">VIP Offers</span>
          </div>
        </article>
      </section>
    </main>
  );
}
