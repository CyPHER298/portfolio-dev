"use client";

import { motion } from "motion/react";
import { BioText } from "./BioText";

export default function Welcome() {
  const title = "HELLO!";
  const subtitle = "WELCOME";
  return (
    <section className="bg-(--bg-from) min-h-screen py-4 px-12 flex flex-col gap-4">
      <h1 className="text-6xl font-bold text-(--text-blue)">
        {title.split("").map((char, index) => (
          <motion.span
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              ease: "easeInOut",
              delay: index / 10 + 0.1,
              duration: 0.2,
            }}
            key={index}
            className="inline-block animate-fade-in"
          >
            {char}
          </motion.span>
        ))}
        <br />
        {subtitle.split("").map((char, index) => (
          <motion.span
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              ease: "easeInOut",
              delay: index / 10 + 0.6,
              duration: 0.2,
            }}
            key={index}
            className="inline-block animate-fade-in"
          >
            {char}
          </motion.span>
        ))}
      </h1>
      <BioText/>
      <ul></ul>
    </section>
  );
}
