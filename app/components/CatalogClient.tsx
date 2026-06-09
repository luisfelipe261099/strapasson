"use client";

import { useState } from "react";
import Image from "next/image";
import { categories } from "@/lib/catalog";

const chips = [{ slug: "todos", name: "Todos" }, ...categories.map((c) => ({ slug: c.slug, name: c.name }))];

export default function CatalogClient() {
  const [active, setActive] = useState("todos");

  return (
    <>
      <div className="cat-filters">
        <div className="wrap">
          {chips.map((c) => (
            <button
              key={c.slug}
              className={`chip${active === c.slug ? " active" : ""}`}
              onClick={() => setActive(c.slug)}
              aria-pressed={active === c.slug}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="wrap">
        {categories.map((cat) => (
          <section
            key={cat.slug}
            id={cat.slug}
            className="cat-section reveal"
            hidden={active !== "todos" && active !== cat.slug}
          >
            <div className="cat-banner">
              <Image src={cat.image} alt={cat.name} fill sizes="(max-width: 1240px) 100vw, 1240px" />
              <div className="b-copy">
                <span className="k">Categoria</span>
                <h2>{cat.name}</h2>
                <p>{cat.blurb}</p>
              </div>
            </div>

            <div className="item-grid">
              {cat.items.map((item) => (
                <article className="item-card" key={item.name}>
                  <div className="item-top">
                    <h3>{item.name}</h3>
                    {item.tag && <span className="badge">{item.tag}</span>}
                  </div>
                  <p>{item.desc}</p>
                  {item.origin && <div className="origin">{item.origin}</div>}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
