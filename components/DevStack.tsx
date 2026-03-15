import {contentHu} from "@/lib/content";

import {Reveal} from "./Reveal";
import {Card} from "./ui/card";

const categoryLabels: Record<keyof typeof contentHu.devstack.categories, string> = {
  languages: "Nyelvek",
  frontend: "Frontend",
  infra: "Infrastruktúra",
  specialty: "Kivitelezési területek"
};

export function DevStack() {
  return (
    <section id="devstack" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="section-title">{contentHu.devstack.title}</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {(
            Object.keys(contentHu.devstack.categories) as Array<
              keyof typeof contentHu.devstack.categories
            >
          ).map((key, idx) => (
            <Reveal key={key} delay={idx * 0.05}>
              <Card className="h-full">
                <h3 className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                  {categoryLabels[key]}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {contentHu.devstack.categories[key].map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-700 bg-background/80 px-2.5 py-1 text-xs text-text-primary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
