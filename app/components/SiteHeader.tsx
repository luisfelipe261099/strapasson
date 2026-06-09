"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site, telLink } from "@/lib/site";

const links = [
  { href: "/#produtos", label: "Produtos" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/#tabuas", label: "Tábuas" },
  { href: "/#nossa-casa", label: "Nossa Casa" },
  { href: "/#visite", label: "Visite-nos" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="tb-left">
            {site.address.district} <span className="dot">◆</span> {site.address.cityState}
          </span>
          <div className="tb-right">
            <span className="tb-hide">Seg–Sáb · 8h às 19h</span>
            <a href={telLink}>{site.phoneDisplay}</a>
          </div>
        </div>
      </div>

      <header className={`header${scrolled ? " scrolled" : ""}`}>
        <div className="wrap">
          <Link href="/" className="brand" aria-label="Strapasson Casa de Frios">
            <span className="monogram">S</span>
            <span className="brand-text">
              <span className="brand-name">{site.name}</span>
              <span className="brand-sub">{site.tagline}</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Navegação principal">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="header-cta">
            <a href={telLink} className="btn btn-primary">
              Fale conosco
            </a>
            <button
              className={`burger${open ? " open" : ""}`}
              aria-label="Abrir menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${open ? " open" : ""}`}>
        {links.map((l, i) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label} <span>{String(i + 1).padStart(2, "0")}</span>
          </Link>
        ))}
        <p className="mm-foot">
          {site.address.street} — {site.address.district}
          <br />
          {site.phoneDisplay}
        </p>
      </div>
    </>
  );
}
