export default function NotFound({ navigate, message }) {
  return (
    <main className="landing">
      <section className="hero pan">
        <h1>Hourtown</h1>
        <p className="tagline">{message}</p>
        <div className="actions">
          <button type="button" className="btn primary" onClick={() => navigate("/")}>Build your own</button>
        </div>
      </section>
    </main>
  );
}
