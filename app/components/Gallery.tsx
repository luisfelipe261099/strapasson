import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./icons";

type Shot = { src: string; k: string; t: string; cls?: string };

const shots: Shot[] = [
  { src: "/gallery/tabua-de-frios.jpg", k: "Tábua", t: "Tábua de frios", cls: "feature" },
  { src: "/gallery/queijo-azul.jpg", k: "Queijos", t: "Gorgonzola & cia" },
  { src: "/gallery/embutidos.jpg", k: "Embutidos", t: "Curados artesanais" },
  { src: "/gallery/vinho-tinto.jpg", k: "Vinhos", t: "Para harmonizar" },
  { src: "/gallery/queijos-coloniais.jpg", k: "Coloniais", t: "Queijos coloniais" },
  { src: "/gallery/salame.jpg", k: "Salames", t: "Fatiado na hora" },
  { src: "/gallery/espumante.jpg", k: "Espumantes", t: "Hora de brindar", cls: "wide" },
  { src: "/gallery/queijo-fresco.jpg", k: "Frescos", t: "Do dia" },
];

export default function Gallery() {
  return (
    <section className="section gallery" id="galeria">
      <div className="wrap">
        <div className="section-head">
          <div className="reveal">
            <span className="eyebrow">Da nossa vitrine</span>
            <h2 className="section-title">
              O olho também <em>prova</em>
            </h2>
          </div>
          <Link href="/catalogo" className="btn btn-ghost reveal d1">
            Ver catálogo <Arrow />
          </Link>
        </div>

        <div className="gallery-grid reveal d1">
          {shots.map((s) => (
            <figure key={s.src} className={`gallery-item${s.cls ? ` ${s.cls}` : ""}`}>
              <Image
                src={s.src}
                alt={s.t}
                fill
                sizes="(max-width: 1000px) 50vw, 25vw"
              />
              <figcaption className="cap">
                <span className="k">{s.k}</span>
                <span className="t">{s.t}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
