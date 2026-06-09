const words = [
  "Queijos", "Vinhos", "Embutidos", "Especiarias", "Antepastos",
  "Azeites", "Produtos Coloniais", "Importados", "Tábuas de Frios",
];

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...words, ...words].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}
