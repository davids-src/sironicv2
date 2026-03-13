"use client";

import {motion} from "framer-motion";
import type {PropsWithChildren} from "react";

type RevealProps = PropsWithChildren<{
  delay?: number;
  className?: string;
}>;

export function Reveal({children, delay = 0, className}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: "-80px"}}
      transition={{duration: 0.35, ease: "easeOut", delay}}
    >
      {children}
    </motion.div>
  );
}
