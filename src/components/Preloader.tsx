"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Code2 } from "lucide-react";

const WELCOME_WORDS = ["Welcome", "to", "Yash's", "Portfolio"];

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isCracking, setIsCracking] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          // Trigger glass crack effect first
          setIsCracking(true);
          setTimeout(() => {
            setIsLoading(false);
            document.body.style.overflow = "unset";
          }, 800);
          return 100;
        }
        const step = Math.floor(Math.random() * 14) + 8;
        return Math.min(prev + step, 100);
      });
    }, 55);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <div className="fixed inset-0 z-50 pointer-events-auto select-none overflow-hidden">
          {/* Glass Shatter Shard 1: Top Left */}
          <motion.div
            initial={{ x: "0%", y: "0%", rotate: 0, opacity: 1 }}
            animate={
              isCracking
                ? {
                    x: "-70%",
                    y: "-70%",
                    rotate: -15,
                    scale: 1.15,
                    opacity: 0,
                  }
                : { x: "0%", y: "0%", rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#FAFAFA]/95 backdrop-blur-xl border-r border-b border-indigo-200/80 shadow-2xl z-20"
          />

          {/* Glass Shatter Shard 2: Top Right */}
          <motion.div
            initial={{ x: "0%", y: "0%", rotate: 0, opacity: 1 }}
            animate={
              isCracking
                ? {
                    x: "70%",
                    y: "-70%",
                    rotate: 15,
                    scale: 1.15,
                    opacity: 0,
                  }
                : { x: "0%", y: "0%", rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#FAFAFA]/95 backdrop-blur-xl border-l border-b border-indigo-200/80 shadow-2xl z-20"
          />

          {/* Glass Shatter Shard 3: Bottom Left */}
          <motion.div
            initial={{ x: "0%", y: "0%", rotate: 0, opacity: 1 }}
            animate={
              isCracking
                ? {
                    x: "-70%",
                    y: "70%",
                    rotate: 15,
                    scale: 1.15,
                    opacity: 0,
                  }
                : { x: "0%", y: "0%", rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[#FAFAFA]/95 backdrop-blur-xl border-r border-t border-indigo-200/80 shadow-2xl z-20"
          />

          {/* Glass Shatter Shard 4: Bottom Right */}
          <motion.div
            initial={{ x: "0%", y: "0%", rotate: 0, opacity: 1 }}
            animate={
              isCracking
                ? {
                    x: "70%",
                    y: "70%",
                    rotate: -15,
                    scale: 1.15,
                    opacity: 0,
                  }
                : { x: "0%", y: "0%", rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#FAFAFA]/95 backdrop-blur-xl border-l border-t border-indigo-200/80 shadow-2xl z-20"
          />

          {/* Glass Crack Lines Overlay (Flashes when 100% reached) */}
          {isCracking && (
            <svg
              className="absolute inset-0 w-full h-full z-30 pointer-events-none stroke-indigo-400/80"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {/* Center Fracture Cracks */}
              <motion.path
                d="M 50 50 L 0 0 M 50 50 L 100 0 M 50 50 L 0 100 M 50 50 L 100 100 M 50 50 L 50 0 M 50 50 L 100 50"
                strokeWidth="0.5"
                fill="none"
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: 1, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
              <motion.path
                d="M 50 50 L 20 80 M 50 50 L 80 20 M 50 50 L 30 10 M 50 50 L 90 70"
                strokeWidth="0.4"
                fill="none"
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: 1, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </svg>
          )}

          {/* Main Content Overlay inside Preloader */}
          <motion.div
            animate={isCracking ? { scale: 0.9, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative z-30 flex flex-col items-center justify-between h-full py-12 px-6"
          >
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50/90 border border-indigo-100/90 px-4 py-1.5 rounded-full shadow-2xs backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin" style={{ animationDuration: "5s" }} />
              <span>Interactive Experience</span>
            </motion.div>

            {/* Center Main Text: "WELCOME TO YASH'S PORTFOLIO" */}
            <div className="flex flex-col items-center gap-6 max-w-xl w-full my-auto text-center">
              {/* Kinetic Staggered Text Reveal */}
              <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900">
                {WELCOME_WORDS.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1 + idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={
                      idx === 2 || idx === 3
                        ? "gradient-text"
                        : "text-gray-900"
                    }
                  >
                    {word}
                  </motion.span>
                ))}
              </div>

              {/* Subtitle Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65, duration: 0.5 }}
                className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 font-medium bg-white/80 px-4 py-1.5 rounded-full border border-gray-200/80 shadow-2xs"
              >
                <Code2 className="w-4 h-4 text-indigo-600" />
                <span>Computer Science Engineering • Creative Developer</span>
              </motion.div>

              {/* Percentage Counter */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-4xl font-mono font-black text-gray-900 tracking-wider mt-2"
              >
                {progress}<span className="text-indigo-600">%</span>
              </motion.div>

              {/* Sleek Progress Line */}
              <div className="w-full max-w-md h-2 rounded-full bg-gray-200/80 overflow-hidden relative shadow-inner border border-gray-200/60">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.1, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Bottom Footer Note */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[11px] font-mono text-gray-400 uppercase tracking-widest"
            >
              Yash Magarde • Portfolio 2026
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
