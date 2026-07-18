const phaseItems = [
  'Products, cart, checkout, and orders',
  'Auth with JWT and protected routes',
  'MongoDB-backed models and API structure',
  'Frontend pages and cart state in later phases',
];

function App() {
  return (
    <main className="page-shell">
      <section className="hero-card">
        <p className="eyebrow">CodeAlpha Internship</p>
        <h1>CodeAlpha Ecommerce Store</h1>
        <p className="intro">
          Phase 1 scaffold is ready. The repository is organized for Express,
          MongoDB, and a React frontend so the later phases can focus on models,
          APIs, and UI work instead of setup churn.
        </p>
        <div className="status-row">
          <span className="status-pill">Phase 1 complete</span>
          <span className="status-note">Awaiting your confirmation to continue to Phase 2</span>
        </div>
      </section>

      <section className="info-grid">
        <article className="info-card">
          <h2>Backend</h2>
          <p>Express server with MongoDB connection wiring and a health endpoint.</p>
        </article>
        <article className="info-card">
          <h2>Frontend</h2>
          <p>React + Vite starter prepared for the e-commerce UI in later phases.</p>
        </article>
        <article className="info-card">
          <h2>Next work</h2>
          <ul>
            {phaseItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}

export default App;
