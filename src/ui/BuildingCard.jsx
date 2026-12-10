export default function BuildingCard({ card, onClose }) {
  return (
    <aside className={card ? "card pan show" : "card pan"} aria-live="polite" aria-hidden={!card}>
      {card && (
        <>
          <button type="button" className="x" onClick={onClose} aria-label="Close">×</button>
          <p className="k">{card.kicker}</p>
          <h3>{card.title}</h3>
          <div className="big">{card.big}</div>
          <p>{card.sub}</p>
          <p className="note">{card.note}</p>
        </>
      )}
    </aside>
  );
}
