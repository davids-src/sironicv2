import {Contact} from "@/components/Contact";
import {DevStack} from "@/components/DevStack";
import {Footer} from "@/components/Footer";
import {Hero} from "@/components/Hero";
import {KonamiTerminal} from "@/components/KonamiTerminal";
import {Navbar} from "@/components/Navbar";
import {Services} from "@/components/Services";
import {Workflow} from "@/components/Workflow";

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Sironic",
  url: "https://sironic.hu",
  description: "Enterprise hálózatépítés, villamos rendszerek és IoT integráció.",
  slogan: "Intelligens infrastruktúra: a bitektől a feszültségig."
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(orgSchema)}}
      />
      <Navbar />
      <main className="relative">
        <Hero />
        <Services />
        <Workflow />
        <DevStack />
        <Contact />
      </main>
      <Footer />
      <KonamiTerminal />
    </>
  );
}
