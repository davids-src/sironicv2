import * as React from "react";

import {cn} from "@/lib/utils";

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({className, ...props}, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border border-slate-800 bg-surface/70 p-6 transition duration-300",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

export {Card};
