import { site, telLink, mapsEmbed, mapsDirections } from "@/lib/site";
import { Pin, Phone, Clock } from "./icons";

export default function Visit() {
  return (
    <section className="section visit" id="visite">
      <div className="wrap">
        <div className="visit-info">
          <span className="eyebrow reveal">Visite-nos</span>
          <h2 className="section-title reveal d1">
            Te esperamos no <em>balcão</em>
          </h2>

          <div className="info-block reveal d2">
            <span className="ib-ic"><Pin /></span>
            <div>
              <h4>Endereço</h4>
              <p>
                {site.address.street} — {site.address.district}
                <br />
                {site.address.cityState}, {site.address.cep}
              </p>
            </div>
          </div>

          <div className="info-block reveal d2">
            <span className="ib-ic"><Phone /></span>
            <div>
              <h4>Telefone</h4>
              <p>
                <a href={telLink}>{site.phoneDisplay}</a>
              </p>
            </div>
          </div>

          <div className="info-block reveal d3">
            <span className="ib-ic"><Clock /></span>
            <div>
              <h4>Horário de funcionamento</h4>
              <div className="hours">
                {site.hours.map((h) => (
                  <div key={h.day}>
                    <span>{h.day}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
                <div>
                  <span className="open">● Aberto agora</span>
                  <span>Fecha às 19h00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="visit-actions reveal d3">
            <a href={mapsDirections} target="_blank" rel="noopener" className="btn btn-primary">
              Como chegar
            </a>
            <a href={telLink} className="btn btn-ghost">
              Ligar agora
            </a>
          </div>
        </div>

        <div className="map-card reveal d2">
          <iframe
            title="Mapa — Strapasson Casa de Frios"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={mapsEmbed}
          />
        </div>
      </div>
    </section>
  );
}
