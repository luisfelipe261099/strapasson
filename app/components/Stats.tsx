import { site } from "@/lib/site";

const stats = [
  { big: site.rating.score, lbl: "Nota no Google" },
  { big: site.rating.count, lbl: "Avaliações" },
  { big: site.rating.followers, lbl: "Seguidores" },
  { big: "100%", lbl: "Santa Felicidade" },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="wrap">
        {stats.map((s, i) => (
          <div key={s.lbl} className={`stat reveal${i ? ` d${i}` : ""}`}>
            <div className="big">{s.big}</div>
            <div className="lbl">{s.lbl}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
