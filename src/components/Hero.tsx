"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const variants: Variants = {
  initial: { opacity: 0.001, x: 40 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      damping: 60,
      stiffness: 200,
      mass: 1.2,
    } as const,
  },
};

export default function Hero() {
  return (
    <section 
      className="min-h-screen flex items-center justify-center px-6 md:px-12 bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/60" />

      <motion.div
        initial="initial"
        animate="animate"
        variants={variants}
        className="text-center max-w-4xl relative z-10"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 text-white">
          Hey, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Nithin Khan SS</span>
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed">
          I design digital experiences that just work—smooth, intuitive, and easy on the eyes. 
          Whether it’s a website, app, or something in between, I make sure it feels effortless. 
          Got something in mind? Let’s make it awesome!
        </p>
      </motion.div>
    </section>
  );
}