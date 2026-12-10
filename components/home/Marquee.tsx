const items = [
  "Estrategia de contenido",
  "Paid media",
  "Branding",
  "Analítica",
  "Guiones",
  "Meta Ads",
  "TikTok",
  "Sistemas de marca",
];

export function Marquee() {
  const track = [...items, ...items];

  return (
    <section aria-label="Servicios y especialidades" className="marquee">
      <div className="marquee-track">
        {track.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`} aria-hidden={index >= items.length}>
            <span className="marquee-dot" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
