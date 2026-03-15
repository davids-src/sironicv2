export const contentHu = {
  hero: {
    headline: "Sironic - Intelligens infrastruktúra: a bitektől a feszültségig.",
    subheadline:
      "Ipari hálózatok, villamos rendszerek és szoftvertechnológia egy mérnöki platformon.",
    ctaPrimary: "Projekt indítása",
    ctaSecondary: "Technológiáink"
  },
  services: {
    title: "IT szolgáltatások fókuszban",
    subtitle:
      "A kritikus rendszereid stabil működésére terveztük. Villamos és biztonságtechnikai kivitelezéssel kiegészítve.",
    items: [
      {
        name: "Menedzselt IT üzemeltetés",
        icon: "Server",
        desc: "Napi IT működtetés, felügyelet, karbantartás és gyors hibaelhárítás vállalati környezetben."
      },
      {
        name: "Hálózat és infrastruktúra",
        icon: "Server",
        desc: "Strukturált hálózatépítés, rack infrastruktúra, vállalati Wi-Fi és VPN stabil, dokumentált kivitelezéssel."
      },
      {
        name: "IT biztonság és hardening",
        icon: "ShieldCheck",
        desc: "Alapvédelmi audit, jogosultsági rend, rendszererősítés és megelőző biztonsági beállítások."
      },
      {
        name: "Web és egyedi szoftvermegoldások",
        icon: "Code2",
        desc: "Üzleti folyamatokra szabott webes rendszerek modern, hosszú távon fenntartható technológiával."
      },
      {
        name: "Biztonságtechnikai rendszerek",
        secondary: true,
        icon: "ShieldCheck",
        desc: "Kamerarendszer, riasztó, beléptetés és távoli elérés beüzemelése IT infrastruktúrával összehangolva."
      },
      {
        name: "Villamos kivitelezés",
        secondary: true,
        icon: "Zap",
        desc: "Szakképesítéssel végezhető villamos szerelési és bővítési munkák, dokumentált átadással."
      }
    ]
  },
  workflow: {
    title: "Működésünk",
    steps: [
      {
        name: "Digitális felmérés",
        desc: "Papírmentes konzultáció és rendszerfelmérés."
      },
      {
        name: "Architecture",
        desc: "Hálózati topológia és villamos rendszertervezés."
      },
      {
        name: "Deployment",
        desc: "Precíz kivitelezés Milwaukee és Fluke eszközökkel."
      },
      {
        name: "Certification",
        desc: "Digitális dokumentáció és mérési jegyzőkönyvek."
      }
    ]
  },
  devstack: {
    title: "Technológiai alapok",
    categories: {
      languages: ["TypeScript", "Python", "Node.js", "C++", "C#"],
      frontend: ["React", "Next.js", "Tailwind CSS", "Blazor"],
      infra: ["Ubiquiti UniFi", "ASUS", "Windows Server", "TP-Link"],
      specialty: [
        "IP kamerarendszerek telepítése",
        "Riasztó- és beléptető rendszerek szerelése",
        "Villanyszerelési kivitelezés és bővítés",
        "Gyengeáramú rendszerek integrációja"
      ]
    }
  },
  contact: {
    title: "Kapcsolat",
    description:
      "Küldj rövid projektbriefet. 24 órán belül visszajelzünk tervezési javaslattal.",
    submit: "Üzenet küldése",
    success: "Köszönjük, megkaptuk az üzenetet.",
    error: "Hiba történt, próbáld újra később."
  }
} as const;
