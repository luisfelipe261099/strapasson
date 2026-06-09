import type { Metadata } from "next";
import Link from "next/link";
import CatalogClient from "../components/CatalogClient";
import ScrollReveal from "../components/ScrollReveal";
import { whatsappLink, telLink } from "@/lib/site";
import { Arrow } from "../components/icons";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Catálogo de queijos, embutidos, vinhos, especiarias, produtos coloniais e importados da Casa de Frios Strapasson, em Santa Felicidade, Curitiba.",
};

export default function CatalogoPage() {
  return (
    <main>
      <section className="subhero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Início</Link> <span>/</span> <span>Catálogo</span>
          </div>
          <h1>
            Nosso <em>catálogo</em> de frios
          </h1>
          <p>
            Uma seleção de queijos, embutidos, vinhos e especiarias — do colonial
            ao importado. Filtre por categoria e descubra o que combina com a sua
            mesa.
          </p>
        </div>
      </section>

      <CatalogClient />

      <section className="catalog-cta">
        <div className="wrap">
          <h2>
            Não achou o que <em>procura</em>?
          </h2>
          <p>
            Fale com a gente: ajudamos a montar sua tábua e indicamos a
            harmonização certa para qualquer ocasião.
          </p>
          <div className="actions">
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-primary">
              Falar no WhatsApp <Arrow />
            </a>
            <a href={telLink} className="btn btn-ghost">
              Ligar agora
            </a>
          </div>
        </div>
      </section>

      <ScrollReveal />
    </main>
  );
}
