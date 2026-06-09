/* Hand-built SVG icon set — all inherit color via currentColor. */
import type { SVGProps } from "react";

type I = SVGProps<SVGSVGElement>;
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Arrow = (p: I) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth={2.5} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* ---- Product icons (48 grid) ---- */
export const Cheese = (p: I) => (
  <svg viewBox="0 0 48 48" {...stroke} strokeWidth={2.2} {...p}>
    <path d="M7 38 V21 L41 38 Z" />
    <circle cx="16" cy="33" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="24" cy="35" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="20" cy="29" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);
export const Salami = (p: I) => (
  <svg viewBox="0 0 48 48" {...stroke} strokeWidth={2.2} {...p}>
    <rect x="7" y="17" width="22" height="14" rx="7" />
    <circle cx="14" cy="24" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="20" cy="21" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="22" cy="27" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="37" cy="24" r="8" />
    <circle cx="37" cy="24" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);
export const Wine = (p: I) => (
  <svg viewBox="0 0 48 48" {...stroke} strokeWidth={2.2} {...p}>
    <path d="M30 8h10v6a5 5 0 0 1-10 0z" />
    <line x1="35" y1="19" x2="35" y2="36" />
    <line x1="30" y1="40" x2="40" y2="40" />
    <path d="M12 8h6v7q4 3 4 9v14a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V24q0-6 4-9z" />
  </svg>
);
export const Spice = (p: I) => (
  <svg viewBox="0 0 48 48" {...stroke} strokeWidth={2.2} {...p}>
    <path d="M16 12h16v4H16z" />
    <path d="M17 16h14v22a3 3 0 0 1-3 3H20a3 3 0 0 1-3-3z" />
    <line x1="20" y1="26" x2="28" y2="26" />
    <line x1="20" y1="31" x2="28" y2="31" />
  </svg>
);
export const Basket = (p: I) => (
  <svg viewBox="0 0 48 48" {...stroke} strokeWidth={2.2} {...p}>
    <path d="M8 18h32l-3 20a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3z" />
    <path d="M14 18a10 10 0 0 1 20 0" />
    <line x1="18" y1="24" x2="16" y2="40" />
    <line x1="30" y1="24" x2="32" y2="40" />
  </svg>
);
export const Globe = (p: I) => (
  <svg viewBox="0 0 48 48" {...stroke} strokeWidth={2.2} {...p}>
    <circle cx="24" cy="24" r="16" />
    <ellipse cx="24" cy="24" rx="7" ry="16" />
    <line x1="8" y1="24" x2="40" y2="24" />
    <path d="M11 16h26M11 32h26" />
  </svg>
);

/* ---- Small (24 grid) ---- */
export const Bottle = (p: I) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M12 2C8 2 5 4 5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9c0-5-3-7-7-7z" />
    <path d="M9 9h6" />
  </svg>
);
export const Board = (p: I) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <rect x="4" y="6" width="16" height="12" rx="3" />
    <path d="M4 11h16" />
  </svg>
);
export const BoardDots = (p: I) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <rect x="4" y="6" width="16" height="13" rx="3" />
    <path d="M4 11h16" />
    <circle cx="8" cy="15" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);
export const Leaf = (p: I) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M11 20A7 7 0 0 1 4 13C4 7 11 4 20 4c0 9-3 16-9 16z" />
    <path d="M4 20c3-4 6-6 10-7" />
  </svg>
);
export const Heart = (p: I) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 21s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.4-7 10-7 10z" />
  </svg>
);
export const Bag = (p: I) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M5 11h14l-1.5 9h-11z" />
    <path d="M8 11a4 4 0 0 1 8 0" />
  </svg>
);
export const Pin = (p: I) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const Phone = (p: I) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z" />
  </svg>
);
export const Clock = (p: I) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const Instagram = (p: I) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);
export const Facebook = (p: I) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M13 22v-8h2.7l.4-3.1H13V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7v3.1h2.6V22z" />
  </svg>
);
export const WhatsApp = (p: I) => (
  <svg viewBox="0 0 32 32" fill="currentColor" {...p}>
    <path d="M16 3C9 3 3.5 8.5 3.5 15.4c0 2.4.7 4.7 1.9 6.7L3 29l7.1-2.3c1.9 1 4 1.6 6.1 1.6 6.9 0 12.5-5.5 12.5-12.4S22.9 3 16 3zm0 22.6c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.2 1.4 1.4-4.1-.2-.4a10 10 0 0 1-1.6-5.4c0-5.6 4.6-10.2 10.3-10.2 5.6 0 10.2 4.6 10.2 10.2 0 5.7-4.6 10.4-10.2 10.4zm5.8-7.6c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.1 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4z" />
  </svg>
);
export const GoogleG = (p: I) => (
  <svg viewBox="0 0 24 24" {...p}>
    <path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2-1.9 3.3-4.7 3.3-7.8z" />
    <path fill="#34A853" d="M12 23c2.9 0 5.4-1 7.2-2.6l-3.5-2.7c-1 .6-2.2 1-3.7 1-2.8 0-5.2-1.9-6.1-4.5H2.3v2.8A11 11 0 0 0 12 23z" />
    <path fill="#FBBC05" d="M5.9 14.2a6.6 6.6 0 0 1 0-4.2V7.2H2.3a11 11 0 0 0 0 9.8z" />
    <path fill="#EA4335" d="M12 5.4c1.6 0 3 .5 4.1 1.6l3-3A11 11 0 0 0 2.3 7.2L5.9 10c.9-2.6 3.3-4.6 6.1-4.6z" />
  </svg>
);
