"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function ResumeCard() {
  return (
    <motion.a
      href="https://drive.google.com/file/d/1jjyXDqZMycTIP7-dPAA-0DuyOtJyc5GM/view?usp=sharing"
      target="_blank"
      rel="noopener"
      className="block bg-gray-900/50 backdrop-blur border border-gray-800 rounded-2xl p-8 hover:border-gray-700 transition-all"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0.001, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", damping: 60, stiffness: 200, mass: 1.2 }}
    >
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-48 h-64 bg-gray-800 rounded-xl overflow-hidden flex-shrink-0">
          <Image
            src="/images/resume-preview.jpg"
            alt="Resume preview"
            width={400}
            height={600}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold mb-4">My résumé, your move</h3>
          <p className="text-gray-400 text-lg">
            A scroll through what I’ve done, and maybe why we should work together.
          </p>
        </div>
      </div>
    </motion.a>
  );
}