import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Cursor } from "@/components/Cursor";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Collaborations } from "@/components/Collaborations";
import { Illustrations } from "@/components/Illustrations";
import { Marquee } from "@/components/Marquee";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Projects />
        <Services />
        <Illustrations />
        <Collaborations />
        <About />
        <Contact />
      </main>
      <footer className="site-footer">
        <span>
          <span>vond</span>rart
        </span>
        <span>© 2026 vondrart studio</span>
        <small className="footer-legal">
          vondrart.studio s.r.o. · Lidická 700/19, Veveří, 602 00 Brno · IČO 29869650 ·
          Zapsáno v obchodním rejstříku vedeném Krajským soudem v Brně, oddíl C, vložka 153257
        </small>
        <small className="footer-legal footer-credit">
          <a href="https://patrikz.dev/cs">Web: Patrik Zukal</a>
        </small>
      </footer>
    </>
  );
}
