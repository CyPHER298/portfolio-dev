"use client";

import { motion, stagger, useReducedMotion, Variants } from "motion/react";
import { BioText } from "./BioText";

export default function Welcome() {
  const reduceMotion = useReducedMotion();
  const lines = ["HELLO!", "WELCOME"];

  const titleVariants: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: stagger(0.3) } },
  };

  const lineVariants: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: stagger(0.035) } },
  };

  const charVariants: Variants = {
    hidden: reduceMotion
      ? { opacity: 0 }
      : { opacity: 0, y: "120%", rotate: 8 },
    visible: {
      opacity: 1,
      y: "0%",
      rotate: 0,
      transition: reduceMotion
        ? { duration: 0 }
        : { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="my-32 mx-64 flex flex-col gap-4">
      <motion.h1
        variants={titleVariants}
        initial="hidden"
        animate="visible"
        aria-label={lines.join(" ")}
        className="text-6xl font-bold leading-[1.1] text-(--lavender-light-gray)"
      >
        {lines.map((line) => (
          <motion.span
            key={line}
            variants={lineVariants}
            aria-hidden
            className="block"
          >
            {line.split("").map((char, index) => (
              <span
                key={index}
                className="inline-block overflow-hidden align-bottom"
              >
                <motion.span variants={charVariants} className="inline-block">
                  {char}
                </motion.span>
              </span>
            ))}
          </motion.span>
        ))}
      </motion.h1>
      <BioText />
      <ul></ul>
    </section>
  );
}
