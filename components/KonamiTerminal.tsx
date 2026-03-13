"use client";

import {AnimatePresence, motion} from "framer-motion";
import {useEffect, useState} from "react";

const konami = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a"
];

export function KonamiTerminal() {
  const [buffer, setBuffer] = useState<string[]>([]);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      setBuffer((prev) => {
        const next = [...prev, key].slice(-konami.length);
        if (next.join("|") === konami.join("|")) {
          setActive(true);
          window.setTimeout(() => setActive(false), 2200);
          return [];
        }
        return next;
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: 8}}
          className="fixed bottom-4 left-4 z-50 rounded-lg border border-primary/50 bg-black/90 px-4 py-3 font-mono text-sm text-primary shadow-glow"
        >
          &gt; Sironic Systems Online
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
