import Link from "next/link";
import { site, telLink, mapsDirections } from "@/lib/site";
import { Instagram, Facebook, Pin } from "./icons";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-top">
          <div className="f-about">
            <div className="brand">
              <span className="monogram">S</span>
              <span className="brand-text">
                <span className="brand-name">{site.name}</span>
                <span className="brand-sub">{site.tagline}</span>
              </span>
            </div>
            <p>
              Tradição italiana em queijos, vinhos, embutidos e especiarias no
              coração de Santa Felicidade, Curitiba.
            </p>
            <div className="f-social">
              <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                <Instagram />
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Facebook">
                <Facebook />
              </a>
              <a href={mapsDirections} target="_blank" rel="noopener" aria-label="Como chegar">
                <Pin />
              </a>
            </div>
          </div>

          <div className="f-links">
            <h5>Navegação</h5>
            <Link href="/#produtos">Produtos</Link>
            <Link href="/catalogo">Catálogo completo</Link>
            <Link href="/#tabuas">Tábuas de frios</Link>
            <Link href="/#nossa-casa">Nossa casa</Link>
            <Link href="/#visite">Visite-nos</Link>
          </div>

          <div className="f-links">
            <h5>Categorias</h5>
            <Link href="/catalogo#queijos">Queijos</Link>
            <Link href="/catalogo#embutidos">Embutidos</Link>
            <Link href="/catalogo#vinhos">Vinhos &amp; Espumantes</Link>
            <Link href="/catalogo#especiarias">Especiarias</Link>
            <Link href="/catalogo#importados">Importados</Link>
          </div>

          <div className="f-contact">
            <h5>Contato</h5>
            <p>
              {site.address.street}
              <br />
              {site.address.district} — {site.address.cityState}
              <br />
              {site.address.cep}
            </p>
            <p>
              <a href={telLink}>{site.phoneDisplay}</a>
            </p>
            <p>Seg–Sáb · 8h às 19h</p>
          </div>
        </div>

        <div className="f-bottom">
          <span>© 2026 {site.name} {site.tagline} — Comércio de Frios.</span>
          <span className="made">Feito com tradição em Santa Felicidade.</span>
        </div>
      </div>
    </footer>
  );
}
