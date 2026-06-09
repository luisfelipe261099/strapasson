# Strapasson · Casa de Frios

Site institucional da **Casa de Frios Strapasson** — Santa Felicidade, Curitiba.
Aplicação **Next.js 16 (App Router) + TypeScript**, estilo editorial de
delicatessen italiana: papel cru, vinho bordô, latão envelhecido e tipografia
Bodoni.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **next/font** (Bodoni Moda + Hanken Grotesk, auto-hospedadas, zero layout shift)
- **next/image** (otimização AVIF/WebP das fotos em `/public/gallery`)
- CSS puro com design tokens (sem framework de UI) — `app/globals.css`

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de produção:

```bash
npm run build
npm run start
```

## Estrutura

```
app/
  layout.tsx            Layout raiz: fontes, SEO, header, footer, botão WhatsApp
  page.tsx              Home (compõe as seções)
  globals.css           Design system (tokens) + componentes
  catalogo/page.tsx     Página de catálogo (/catalogo)
  components/
    SiteHeader.tsx      Header fixo + menu mobile (client)
    SiteFooter.tsx
    WhatsAppButton.tsx  Botão flutuante de WhatsApp
    ScrollReveal.tsx    Revelação por scroll (IntersectionObserver, client)
    Hero, Marquee, Products, Gallery, Tabua, Stats, About, Reviews, Visit
    CatalogClient.tsx   Filtro de categorias do catálogo (client)
    icons.tsx           Ícones SVG feitos à mão
lib/
  site.ts               ⭐ Configuração central (telefone, WhatsApp, endereço, redes)
  catalog.ts            Dados do catálogo (categorias e itens)
public/gallery/         Fotos reais (queijos, embutidos, vinhos, tábua…)
legacy/                 Protótipo estático original (HTML/CSS/JS) — referência
```

## O que personalizar

Tudo o que muda entre "demo" e "no ar" está em **`lib/site.ts`**:

- `whatsapp` — **importante**: hoje usa o telefone FIXO como placeholder. Troque
  pelo número real de WhatsApp da loja (formato internacional, só dígitos, ex.:
  `5541999999999`). O botão flutuante e os CTAs já usam essa variável.
- `phoneDisplay` / `phoneE164`, `address`, `hours`, `social` (Instagram/Facebook).
- `rating` — nota e contagem de avaliações.

Outros pontos:
- **Catálogo**: nomes, descrições e fotos em `lib/catalog.ts`.
- **Avaliações**: textos/nomes em `app/components/Reviews.tsx` são exemplos.
- **Fotos**: substitua os arquivos em `public/gallery/` mantendo os nomes.
- **Mapa**: incorporado via Google Maps com o endereço real (sem chave de API).

## Deploy na Vercel

O projeto é **zero-config** para a Vercel (o framework é detectado automaticamente).

**Opção A — CLI:**
```bash
npm i -g vercel
vercel          # cria/linka o projeto (preview)
vercel --prod   # publica em produção
```

**Opção B — Git:** suba o repositório para o GitHub e clique em *Import Project*
em [vercel.com/new](https://vercel.com/new). Cada push gera um preview; a branch
de produção publica no domínio principal.

Nada de variáveis de ambiente é necessário para o site funcionar.

## Acessibilidade & performance

- Fontes auto-hospedadas (sem requisição externa bloqueante).
- `prefers-reduced-motion` respeitado (animações desligadas).
- Imagens otimizadas pelo `next/image`; ícones em SVG inline.
- Páginas pré-renderizadas como conteúdo estático (`/` e `/catalogo`).
