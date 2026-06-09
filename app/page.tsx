import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Products from "./components/Products";
import Gallery from "./components/Gallery";
import Tabua from "./components/Tabua";
import Stats from "./components/Stats";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Visit from "./components/Visit";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Products />
      <Gallery />
      <Tabua />
      <Stats />
      <About />
      <Reviews />
      <Visit />
      <ScrollReveal />
    </main>
  );
}
