"use client";

import { motion, Transition, useReducedMotion, Variants } from "motion/react";
import Image from "next/image";
import { useState } from "react";

export const Header = () => {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const roll: Variants = {
    rest: { y: "0%" },
    hover: { y: "-100%" },
  };

  const transition: Transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.25, ease: [0.76, 0, 0.24, 1] };
  return (
    <header className="w-full py-4 px-12 flex items-center bg-(--olive-green)/20 justify-between backdrop-blur-sm absolute top-0 border-b border-(--olive-green)">
      <div className="flex gap-2 items-center">
        <Image alt="Logo Porftolio" src={"/logo.svg"} width={50} height={50} className="rounded-lg"/>
        {/* <ul className="flex gap-1 items-center">
          <li className="w-px h-1 border border-white"></li>
          <li className="w-px h-2 border border-white"></li>
          <li className="w-px h-4 border border-white"></li>
          <li className="w-px h-3 border border-white"></li>
          <li className="w-px h-2 border border-white"></li>
          <li className="w-px h-3 border border-white"></li>
          <li className="w-px h-4 border border-white"></li>
          <li className="w-px h-2 border border-white"></li>
          <li className="w-px h-1 border border-white"></li>
        </ul> */}
        <span className="font-bold text-2xl text-(--lavender-light-gray)">
          {"<Rick />"}
        </span>
      </div>
      <motion.nav className="flex">
        <ul className="flex gap-8" onMouseLeave={() => setHovered(null)}>
          {navItems.map((item) => (
            <li
              key={item.name}
              className="relative"
              onMouseEnter={() => setHovered(item.name)}
            >
              <motion.a
                href={item.href}
                initial="rest"
                animate="rest"
                whileHover="hover"
                className="relative block overflow-hidden text-lg text-(--sage-green)"
              >
                <motion.span
                  className="block"
                  variants={roll}
                  transition={transition}
                >
                  {item.name}
                </motion.span>
                <motion.span
                  aria-hidden
                  className="absolute left-0 top-full block text-(--lavender-light-gray)"
                  variants={roll}
                  transition={transition}
                >
                  {item.name}
                </motion.span>
              </motion.a>
              {hovered === item.name && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute border-b-2 border-(--moss-green) w-full"
                  transition={{ type: "spring", stiffness: 250, damping: 32 }}
                />
              )}
            </li>
          ))}
        </ul>
      </motion.nav>
    </header>
  );
};
