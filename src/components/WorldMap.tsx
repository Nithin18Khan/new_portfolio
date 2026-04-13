"use client";

import { motion } from "framer-motion";

export default function WorldMap() {
  return (
    <div className="relative w-full h-[500px] flex items-center justify-center bg-transparent overflow-hidden">
      
      {/* THE GLOBE CONTAINER */}
      <div className="relative w-[420px] h-[420px] rounded-full flex items-center justify-center overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(255,255,255,0.05)] bg-black/20">
        
        {/* OPTIMIZED DOT LAYER */}
        <motion.div 
          className="absolute inset-0 w-[200%] h-full"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: '8px 8px', 
            maskImage: `url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')`,
            WebkitMaskImage: `url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')`,
            maskSize: '50% 100%',
            WebkitMaskSize: '50% 100%',
            maskRepeat: 'repeat-x',
          }}
        >
          {/* INTENSE FLICKER OVERLAY - Using Standard CSS for Performance */}
          <div 
            className="w-full h-full bg-white animate-pulse-fast"
            style={{ 
              mixBlendMode: 'multiply',
              animation: 'flicker 0.15s steps(2) infinite'
            }}
          />
        </motion.div>

        {/* SPHERICAL SHADING */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,transparent_20%,rgba(0,0,0,0.9)_100%)] z-20 pointer-events-none" />
        
        {/* Top-down Shine */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,transparent_50%)] z-25 pointer-events-none" />
      </div>

      {/* GLOBAL VIGNETTE */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#000_100%)] z-40 pointer-events-none" />

      {/* Global CSS for the Flicker (Add this to your globals.css or keep it here in a <style> tag) */}
      <style jsx global>{`
        @keyframes flicker {
          0% { opacity: 0.3; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}