"use client";

import Link from "next/link";
import {useEffect, useState} from "react";

import {cn} from "@/lib/utils";

const navItems = [
  {href: "#services", label: "Szolgáltatások"},
  {href: "#workflow", label: "Működés"},
  {href: "#devstack", label: "Stack"},
  {href: "#contact", label: "Kapcsolat"}
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 mx-auto w-full px-4 pt-4 transition-all duration-300",
        scrolled ? "pt-2" : "pt-4"
      )}
    >
      <nav
        className={cn(
          "glass mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-3",
          scrolled ? "shadow-glow" : "shadow-none"
        )}
        aria-label="Fő navigáció"
      >
        <Link href="#" className="font-mono text-sm text-text-primary">
          SIR<span className="text-primary">ONIC</span>
        </Link>
        <ul className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="#contact"
          className="rounded-md border border-primary/40 px-3 py-2 text-xs text-text-primary transition hover:border-primary hover:shadow-glow"
        >
          Projekt indítása
        </Link>
      </nav>
    </header>
  );
}
