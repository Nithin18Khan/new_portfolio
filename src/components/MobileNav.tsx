"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  const menuVariants = {
    closed: { x: "100%" },
    open: { x: 0 },
  };

  return (
    <>
      <button
        className="fixed top-8 right-8 z-50 md:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu size={32} className="text-white" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            />

            <motion.nav
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              transition={{ type: "spring", damping: 40, stiffness: 400 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-zinc-950 z-50 p-8 overflow-y-auto"
            >
              <button
                className="absolute top-8 right-8"
                onClick={() => setOpen(false)}
              >
                <X size={32} className="text-white" />
              </button>

              <div className="mt-32 space-y-12 text-left">
                <Link
                  href="/"
                  className="block text-3xl font-medium hover:text-gray-400 transition"
                  onClick={() => setOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/works"
                  className="block text-3xl font-medium hover:text-gray-400 transition"
                  onClick={() => setOpen(false)}
                >
                  Works
                </Link>
                <Link
                  href="/contact"
                  className="block text-3xl font-medium hover:text-gray-400 transition"
                  onClick={() => setOpen(false)}
                >
                  Contact
                </Link>
                <a
                  href="https://drive.google.com/file/d/1jjyXDqZMycTIP7-dPAA-0DuyOtJyc5GM/view?usp=sharing"
                  target="_blank"
                  rel="noopener"
                  className="block text-3xl font-medium hover:text-gray-400 transition"
                >
                  My résumé, your move
                </a>

                <div className="pt-20">
                  <h4 className="text-4xl font-bold">Let’s work together</h4>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}