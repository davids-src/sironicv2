import Link from "next/link";

import {contentHu} from "@/lib/content";

import {Reveal} from "./Reveal";
import {Button} from "./ui/button";

export function Hero() {
  return (
    <section id="hero" className="section-padding relative overflow-hidden pb-28 pt-16">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
            High-End Hybrid Infrastructure Solutions
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {contentHu.hero.headline}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-lg text-text-secondary">
            {contentHu.hero.subheadline}
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-4">
          <Button size="lg" asChild>
            <Link href="#contact">{contentHu.hero.ctaPrimary}</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="#devstack">{contentHu.hero.ctaSecondary}</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
