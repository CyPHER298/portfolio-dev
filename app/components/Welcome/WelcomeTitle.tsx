"use client";

import { motion } from "motion/react";

export const WelcomeTitle = () => {
  const fullstackLabel = "FULLSTACK";

  return (
    <h1>
      {fullstackLabel.split("").map((char, i) => (
        <motion.span
          key={char + i}
          aria-label={fullstackLabel}
          initial={{ y: -100, opacity: 1 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.1 + i * 0.04, duration: 0.4, ease: "easeOut" }}
          className="text-(--lavender-light-gray) text-7xl font-bold inline-bloc"
        >
          {char}
        </motion.span>
      ))}
    </h1>
  );
};
