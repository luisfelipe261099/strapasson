import Image from "next/image";
import { Leaf, Heart, BoardDots, Bag } from "./icons";

const features = [
  { icon: <Leaf />, h: "Curadoria de verdade", p: "Só entra na prateleira o que a gente provaria." },
  { icon: <Heart />, h: "Atendimento que entende", p: "Indicação certa para cada ocasião." },
  { icon: <BoardDots />, h: "Tábuas sob medida", p: "Montadas no capricho, do seu jeito." },
  { icon: <Bag />, h: "Colonial & importado", p: "O melhor dos dois mundos lado a lado." },
];

export default function About() {
  return (
    <section className="section about" id="nossa-casa">
      <div className="wrap">
        <div className="about-visual reveal" aria-hidden="true">
          <div className="frame">
            <Image
              src="/gallery/ambiente.jpg"
              alt="Mesa posta com queijos, vinhos e acompanhamentos"
              fill
              sizes="(max-width: 1000px) 90vw, 40vw"
            />
          </div>
          <Image
            className="badge"
            src="/selo-strapasson.png"
            alt="Selo Strapasson — Est. Santa Felicidade, Curitiba — PR"
            width={140}
            height={140}
          />
        </div>

        <div className="about-copy">
          <span className="eyebrow reveal">Nossa casa</span>
          <h2 className="section-title reveal d1">
            Uma esquina de <em>Santa Felicidade</em>
          </h2>
          <p className="reveal d2">
            No bairro mais italiano de Curitiba, a Strapasson é ponto de encontro
            de quem aprecia comida boa. Aqui o queijo se prova, o vinho se
            conversa e a tábua se monta no capricho.
          </p>
          <p className="reveal d2">
            Reunimos o melhor do colonial e do importado num só lugar, com um
            atendimento que conhece cada produto pelo nome — e indica a
            combinação certa para a sua mesa.
          </p>

          <div className="about-features reveal d3">
            {features.map((f) => (
              <div className="about-feature" key={f.h}>
                <span className="fic">{f.icon}</span>
                <div>
                  <h4>{f.h}</h4>
                  <p>{f.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
