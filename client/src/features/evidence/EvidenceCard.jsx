export default function EvidenceCard({ clip }) {
  return (
    <article className="evidence-card">
      <div className="evidence-card__preview" aria-hidden="true">
        <span>CLIP</span>
      </div>
      <div className="evidence-card__body">
        <p className="evidence-card__player">{clip.player}</p>
        <h3>{clip.title}</h3>
        <p className="evidence-card__description">{clip.description}</p>
      </div>
    </article>
  );
}
