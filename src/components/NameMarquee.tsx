"use client";
import { motion } from "framer-motion";

export default function NameMarquee() {
    const name = "Nithin Khan — ";

    return (
        <div className="relative h-full w-full bg-[#111] flex items-center overflow-hidden">
            {/* Horizontal Marquee Container */}
            <motion.div
                className="flex whitespace-nowrap"
                animate={{ x: [0, -1000] }}
                transition={{
                    repeat: Infinity,
                    duration: 20,
                    ease: "linear"
                }}
            >
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <h1 key={i} className="text-6xl font-black italic text-white/90 px-4 uppercase tracking-tighter">
                        {name}
                    </h1>
                ))}
            </motion.div>

            {/* Label */}
            <span className="absolute bottom-4 left-6 text-[8px] text-red-500 uppercase font-bold tracking-widest z-10">
                Name Marquee Horizontal
            </span>
        </div>
    );
}