import Image from "next/image";
import { telLink } from "@/lib/site";
import { Arrow } from "./icons";

const steps = [
  { n: "1", h: "Escolha os queijos e embutidos", p: "Do mais suave ao mais marcante, com a nossa orientação." },
  { n: "2", h: "Adicione os acompanhamentos", p: "Pães, geleias, castanhas, frutas e azeitonas." },
  { n: "3", h: "Retire ou combine a entrega", p: "Tudo pronto, montado e no ponto para servir." },
];

export default function Tabua() {
  return (
    <section className="tabua" id="tabuas">
      <div className="wrap">
        <div className="tabua-copy reveal">
          <span className="eyebrow">A especialidade da casa</span>
          <h2>
            Monte a sua <em>tábua de frios</em>
          </h2>
          <p>
            Para receber em casa, comemorar ou presentear. A gente ajuda você a
            escolher a combinação certa de queijos, embutidos, pães e
            acompanhamentos.
          </p>
          <div className="tabua-steps">
            {steps.map((s) => (
              <div className="tabua-step" key={s.n}>
                <span className="n">{s.n}</span>
                <div>
                  <h4>{s.h}</h4>
                  <p>{s.p}</p>
                </div>
              </div>
            ))}
          </div>
          <a href={telLink} className="btn btn-brass">
            Encomendar pelo telefone <Arrow />
          </a>
        </div>

        <div className="tabua-visual reveal d2" aria-hidden="true">
          <div className="price-seal">
            <b>Sob</b>
            <span>medida</span>
          </div>
          <div className="tabua-photo">
            <Image
              src="/gallery/tabua-de-frios.jpg"
              alt="Tábua de frios montada com queijos, embutidos e acompanhamentos"
              fill
              sizes="(max-width: 1000px) 90vw, 45vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
