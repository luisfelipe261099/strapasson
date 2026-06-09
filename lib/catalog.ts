/**
 * Catálogo de produtos. Conteúdo ilustrativo — ajuste nomes, descrições e
 * fotos conforme o estoque real da loja.
 */

export type Item = {
  name: string;
  desc: string;
  origin?: string;
  tag?: string;
};

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  image: string;
  items: Item[];
};

export const categories: Category[] = [
  {
    slug: "queijos",
    name: "Queijos",
    blurb: "Do colonial fresquinho aos curados que pedem um bom vinho.",
    image: "/gallery/queijo-azul.jpg",
    items: [
      { name: "Gorgonzola", desc: "Cremoso e marcante, com veios azuis.", tag: "Importado" },
      { name: "Provolone", desc: "Defumado ou fresco, ótimo na chapa.", origin: "Colonial" },
      { name: "Parmesão curado", desc: "Maturação longa, sabor intenso.", origin: "12 meses" },
      { name: "Brie", desc: "Casca branca, interior amanteigado.", tag: "Importado" },
      { name: "Queijo colonial", desc: "Direto de quem faz, sabor de casa.", origin: "Colonial" },
      { name: "Provolone apimentado", desc: "Para quem gosta de um toque picante." },
    ],
  },
  {
    slug: "embutidos",
    name: "Embutidos",
    blurb: "Salames, copas e presuntos curados, fatiados na hora.",
    image: "/gallery/embutidos.jpg",
    items: [
      { name: "Salame italiano", desc: "Cura lenta, grão fino, levemente apimentado." },
      { name: "Copa lombo", desc: "Curada e temperada, fatia fina." },
      { name: "Presunto cru", desc: "Maturado, derrete na boca.", tag: "Importado" },
      { name: "Mortadela artesanal", desc: "Com pistache, do jeito de Bolonha." },
      { name: "Salaminho", desc: "Petisco perfeito para a tábua." },
      { name: "Bresaola", desc: "Carne curada magra, delicada.", tag: "Importado" },
    ],
  },
  {
    slug: "vinhos",
    name: "Vinhos & Espumantes",
    blurb: "Rótulos nacionais e importados para cada harmonização.",
    image: "/gallery/vinho-tinto.jpg",
    items: [
      { name: "Tinto encorpado", desc: "Para queijos curados e embutidos." },
      { name: "Branco seco", desc: "Fresco, harmoniza com queijos leves." },
      { name: "Espumante Brut", desc: "Borbulhas finas para comemorar." },
      { name: "Rosé", desc: "Versátil, ótimo para a tábua." },
      { name: "Vinho colonial", desc: "Tradição da serra, suave e frutado.", origin: "Nacional" },
      { name: "Prosecco", desc: "Leve e aromático.", tag: "Importado" },
    ],
  },
  {
    slug: "especiarias",
    name: "Especiarias & Conservas",
    blurb: "Azeites, antepastos, geleias e molhos para completar.",
    image: "/gallery/ambiente.jpg",
    items: [
      { name: "Azeite extra virgem", desc: "Acidez baixa, sabor frutado.", tag: "Importado" },
      { name: "Antepasto de berinjela", desc: "Para passar no pão." },
      { name: "Geleia de pimenta", desc: "Doce e picante, par perfeito do queijo." },
      { name: "Azeitonas recheadas", desc: "Verdes, pretas e temperadas." },
      { name: "Molho pesto", desc: "Manjericão, alho e parmesão." },
      { name: "Mel artesanal", desc: "Combina com queijos azuis.", origin: "Colonial" },
    ],
  },
  {
    slug: "coloniais",
    name: "Produtos Coloniais",
    blurb: "O melhor da produção artesanal, com procedência.",
    image: "/gallery/queijos-coloniais.jpg",
    items: [
      { name: "Pão caseiro", desc: "Casca crocante, miolo macio." },
      { name: "Doce de leite", desc: "Cremoso, panela de cobre." },
      { name: "Linguiça defumada", desc: "Tempero de roça, defumação lenta." },
      { name: "Geleias artesanais", desc: "Frutas da estação." },
      { name: "Salame colonial", desc: "Receita de família." },
      { name: "Queijo defumado", desc: "Aroma marcante." },
    ],
  },
  {
    slug: "importados",
    name: "Importados",
    blurb: "Uma curadoria fina de iguarias de origem.",
    image: "/gallery/presunto-cru.jpg",
    items: [
      { name: "Parmigiano Reggiano", desc: "O rei dos queijos.", tag: "Itália" },
      { name: "Jamón serrano", desc: "Cura espanhola tradicional.", tag: "Espanha" },
      { name: "Manchego", desc: "Queijo de ovelha curado.", tag: "Espanha" },
      { name: "Camembert", desc: "Cremoso e elegante.", tag: "França" },
      { name: "Grissini", desc: "Palitos crocantes para a tábua.", tag: "Itália" },
      { name: "Azeitona Kalamata", desc: "Intensa e carnuda.", tag: "Grécia" },
    ],
  },
];
