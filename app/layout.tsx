import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import WhatsAppButton from "./components/WhatsAppButton";

const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://strapasson-casa-de-frios.vercel.app"),
  title: {
    default: "Strapasson · Casa de Frios — Queijos, Vinhos e Embutidos · Santa Felicidade",
    template: "%s · Strapasson Casa de Frios",
  },
  description:
    "Casa de Frios Strapasson — tradição italiana em queijos, vinhos, embutidos e especiarias no coração de Santa Felicidade, Curitiba. Produtos coloniais e importados, e tábuas de frios sob medida.",
  keywords: [
    "casa de frios",
    "queijos",
    "vinhos",
    "embutidos",
    "tábua de frios",
    "Santa Felicidade",
    "Curitiba",
    "Strapasson",
  ],
  openGraph: {
    title: "Strapasson · Casa de Frios",
    description:
      "Queijos, vinhos, embutidos e especiarias no bairro mais italiano de Curitiba.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#6e1622",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
