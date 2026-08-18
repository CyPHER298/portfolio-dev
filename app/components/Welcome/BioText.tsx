import { motion, Variants } from "motion/react";

export const BioText = () => {
    const text = "My name is Henrique Batista, a full-stack developer based in São Paulo, São Paulo, Brasil. I design and build web applications with a focus on performance, scalability, and user experience. I have experience working with a variety of technologies, including React, TypeScript, Python and Spring.";

const words = text.split(" ");

const containerVariants = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.03, delayChildren: 0.8 },
  }),
};

const childVariants: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

{
  return (
    <motion.p
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="text-lg text-(--text-white) w-1/2 flex flex-wrap gap-x-1.5"
    >
      {words.map((word, index) => (
        <motion.span key={index} variants={childVariants} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.p>
  );}
}