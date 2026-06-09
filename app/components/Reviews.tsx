import { site } from "@/lib/site";
import { GoogleG } from "./icons";

const reviews = [
  {
    avatar: "W",
    name: "Will Jr.",
    quote:
      "Produtos de qualidade e atendimento muito bom. De tudo um pouco, produtos diferenciados, coloniais e gerais. Recomendo!",
  },
  {
    avatar: "M",
    name: "Marina C.",
    quote:
      "Os melhores queijos e vinhos de Curitiba. Sempre acho o que procuro e o pessoal entende muito do que vende.",
  },
  {
    avatar: "R",
    name: "Rafael T.",
    quote:
      "Pedi uma tábua para receber em casa e foi um sucesso. Montagem caprichada e tudo fresquíssimo. Voltarei sempre.",
  },
];

export default function Reviews() {
  return (
    <section className="section reviews" id="avaliacoes">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow center reveal">O que dizem os clientes</span>
          <h2 className="section-title reveal d1" style={{ textAlign: "center" }}>
            Reputação <em>conquistada</em> no balcão
          </h2>
          <p className="lede reveal d2">
            Mais de mil avaliações e uma média que fala por si.
          </p>
          <div className="google-pill reveal d2">
            <GoogleG width={18} height={18} />
            <span className="stars">★★★★★</span> {site.rating.score} ·{" "}
            {site.rating.count} avaliações no Google
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <article key={r.name} className={`review-card reveal${i ? ` d${i}` : ""}`}>
              <div className="stars">★★★★★</div>
              <p className="quote">“{r.quote}”</p>
              <div className="who">
                <span className="avatar">{r.avatar}</span>
                <div>
                  <div className="name">{r.name}</div>
                  <div className="meta">Avaliação no Google</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
