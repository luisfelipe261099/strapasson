import Image from "next/image";

type Product = {
  num: string;
  image: string;
  title: string;
  desc: string;
  tags: string[];
};

const products: Product[] = [
  {
    num: "01",
    image: "/gallery/queijo-azul.jpg",
    title: "Queijos",
    desc: "Coloniais frescos, curados e os clássicos importados que não podem faltar na tábua.",
    tags: ["Provolone", "Gorgonzola", "Parmesão", "Brie"],
  },
  {
    num: "02",
    image: "/gallery/embutidos.jpg",
    title: "Embutidos",
    desc: "Salames artesanais, copa, presunto cru e mortadela de verdade, fatiados na hora.",
    tags: ["Salame", "Copa", "Presunto cru", "Mortadela"],
  },
  {
    num: "03",
    image: "/gallery/vinho-tinto.jpg",
    title: "Vinhos & Espumantes",
    desc: "Rótulos nacionais e importados para harmonizar com cada queijo e embutido.",
    tags: ["Tintos", "Brancos", "Espumantes"],
  },
  {
    num: "04",
    image: "/gallery/especiarias.jpg",
    title: "Especiarias & Conservas",
    desc: "Azeites, antepastos, geleias, molhos e conservas para completar a experiência.",
    tags: ["Azeites", "Antepastos", "Geleias"],
  },
  {
    num: "05",
    image: "/gallery/queijos-coloniais.jpg",
    title: "Produtos Coloniais",
    desc: "Direto de quem faz: o sabor de casa, com a procedência de sempre.",
    tags: ["Artesanais", "Doces", "Defumados"],
  },
  {
    num: "06",
    image: "/gallery/presunto-cru.jpg",
    title: "Importados",
    desc: "Uma curadoria fina de queijos e iguarias de origem para quem gosta de novidade.",
    tags: ["Itália", "França", "Espanha"],
  },
];

export default function Products() {
  return (
    <section className="section" id="produtos">
      <div className="wrap">
        <div className="section-head">
          <div className="reveal">
            <span className="eyebrow">Nossa seleção</span>
            <h2 className="section-title">
              Tudo o que faz uma <em>boa mesa</em>
            </h2>
          </div>
          <p className="lede reveal d1">
            Do colonial ao importado: produtos diferenciados, de qualidade, com o
            atendimento que entende do assunto.
          </p>
        </div>

        <div className="products-grid">
          {products.map((p, i) => (
            <article key={p.num} className={`product-card reveal${i % 3 ? ` d${i % 3}` : ""}`}>
              <div className="pc-photo">
                <Image src={p.image} alt={p.title} fill sizes="(max-width: 1000px) 50vw, 33vw" />
                <span className="pc-num">{p.num}</span>
              </div>
              <div className="pc-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
