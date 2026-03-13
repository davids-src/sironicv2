import {CheckCircle2} from "lucide-react";

import {contentHu} from "@/lib/content";

import {Reveal} from "./Reveal";
import {Card} from "./ui/card";

export function Workflow() {
  return (
    <section id="workflow" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="section-title">{contentHu.workflow.title}</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-4">
          {contentHu.workflow.steps.map((step, idx) => (
            <Reveal key={step.name} delay={idx * 0.06}>
              <Card className="h-full border-slate-800">
                <div className="mb-4 flex items-center gap-2 text-primary">
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="font-mono text-xs text-text-secondary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-base font-medium">{step.name}</h3>
                <p className="mt-2 text-sm text-text-secondary">{step.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
