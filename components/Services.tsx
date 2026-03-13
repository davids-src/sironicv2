import {Code2, type LucideIcon, Server, ShieldCheck, Zap} from "lucide-react";

import {contentHu} from "@/lib/content";

import {Reveal} from "./Reveal";
import {Card} from "./ui/card";

const iconMap: Record<string, LucideIcon> = {
  Server,
  Zap,
  ShieldCheck,
  Code2
};

export function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="section-title">{contentHu.services.title}</h2>
          <p className="section-subtitle">{contentHu.services.subtitle}</p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {contentHu.services.items.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal key={item.name} delay={idx * 0.06}>
                <Card className="group relative h-full overflow-hidden hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/20 blur-2xl" />
                  </div>
                  <div className="relative flex items-start gap-4">
                    <div className="rounded-lg border border-primary/40 bg-primary/10 p-2 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-medium text-text-primary">{item.name}</h3>
                        {"secondary" in item && item.secondary ? (
                          <span className="rounded-full border border-slate-600 px-2 py-0.5 text-[10px] uppercase tracking-wider text-text-secondary">
                            Kiegészítő
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
