import Image from "next/image";
import { site, telLink } from "@/lib/site";
import { Arrow, Bottle, Board, Leaf } from "./icons";

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="wrap">
        <div className="hero-copy">
          <span className="eyebrow">Casa de Frios · desde Santa Felicidade</span>
          <h1>
            <span className="small">Comércio de Frios</span>
            Strapasson
            <span className="script">o sabor da tradição.</span>
          </h1>
          <p className="lede">
            Queijos coloniais e importados, embutidos artesanais, vinhos
            selecionados e especiarias escolhidas a dedo — no bairro mais
            italiano de Curitiba.
          </p>
          <div className="hero-actions">
            <a href="#produtos" className="btn btn-primary">
              Ver produtos <Arrow />
            </a>
            <a href="#tabuas" className="btn btn-ghost">
              Monte sua tábua
            </a>
          </div>
          <div className="hero-rating">
            <span className="rate-num">{site.rating.score}</span>
            <div>
              <div className="stars">★★★★★</div>
              <div className="rate-txt">
                <strong>{site.rating.count} avaliações</strong> no Google
              </div>
            </div>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="panel" />
          <svg className="seal-ring" viewBox="0 0 100 100">
            <defs>
              <path
                id="ring"
                d="M 50,50 m -39,0 a 39,39 0 1,1 78,0 a 39,39 0 1,1 -78,0"
              />
            </defs>
            <text>
              <textPath href="#ring" startOffset="0%">
                QUEIJOS · VINHOS · EMBUTIDOS · ESPECIARIAS · COLONIAIS · IMPORTADOS ·{" "}
              </textPath>
            </text>
          </svg>
          <div className="center-photo">
            <Image
              src="/gallery/hero-destaque.jpg"
              alt="Seleção de queijos da Strapasson"
              fill
              priority
              sizes="(max-width: 1000px) 60vw, 26vw"
            />
          </div>

          <div className="hero-chip c1">
            <span className="ic"><Bottle /></span>
            Vinhos selecionados
          </div>
          <div className="hero-chip c2">
            <span className="ic"><Board /></span>
            Tábuas sob medida
          </div>
          <div className="hero-chip c3">
            <span className="ic"><Leaf /></span>
            Produtos coloniais
          </div>
        </div>
      </div>
    </section>
  );
}
