"use client";

import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Mail, ArrowDown, Sparkles, Code2, Cpu, Rocket } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/SocialIcons";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-28 pb-16 px-4 overflow-hidden"
    >
      {/* 1. Continuous Morphing Ambient Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        {/* Top Centered Morphing Violet Glow */}
        <motion.div
          animate={{
            scale: [1, 1.18, 1],
            rotate: [0, 45, 0],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-36 left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-indigo-200/50 via-purple-200/40 to-blue-100/30 rounded-full blur-3xl"
        />

        {/* Right Corner Floating Blue Glow */}
        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 -right-24 w-[480px] h-[480px] bg-gradient-to-bl from-blue-200/40 via-indigo-100/30 to-pink-100/20 rounded-full blur-3xl"
        />

        {/* Left Bottom Floating Pink/Purple Accent Glow */}
        <motion.div
          animate={{
            x: [0, 35, 0],
            y: [0, -25, 0],
            scale: [0.9, 1.1, 0.9],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-10 -left-20 w-[420px] h-[420px] bg-gradient-to-tr from-purple-200/30 via-indigo-100/30 to-blue-50/20 rounded-full blur-3xl"
        />

        {/* Minimal Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:36px_36px]" />
      </div>

      {/* 2. Floating Continuous Animated Pills / Badges in Background */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none max-w-6xl mx-auto z-0">
        {/* Floating Pill Left Top */}
        <motion.div
          animate={{
            y: [0, -14, 0],
            rotate: [-2, 2, -2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-36 left-8 glass-card px-4 py-2 rounded-full border border-indigo-200/80 shadow-md flex items-center gap-2 text-xs font-semibold text-gray-800 bg-white/80 backdrop-blur-md"
        >
          <Code2 className="w-3.5 h-3.5 text-indigo-600" />
          <span>Fullstack Next.js 16</span>
        </motion.div>

        {/* Floating Pill Right Top */}
        <motion.div
          animate={{
            y: [0, -18, 0],
            rotate: [2, -2, 2],
          }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-44 right-10 glass-card px-4 py-2 rounded-full border border-purple-200/80 shadow-md flex items-center gap-2 text-xs font-semibold text-gray-800 bg-white/80 backdrop-blur-md"
        >
          <Cpu className="w-3.5 h-3.5 text-purple-600" />
          <span>Gemini AI Integrations</span>
        </motion.div>

        {/* Floating Pill Bottom Left */}
        <motion.div
          animate={{
            y: [0, -12, 0],
            rotate: [-1, 1.5, -1],
          }}
          transition={{
            duration: 5.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-32 left-12 glass-card px-4 py-2 rounded-full border border-blue-200/80 shadow-md flex items-center gap-2 text-xs font-semibold text-gray-800 bg-white/80 backdrop-blur-md"
        >
          <Rocket className="w-3.5 h-3.5 text-blue-600" />
          <span>5+ Completed Apps</span>
        </motion.div>
      </div>

      {/* 3. Main Hero Content Container */}
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Welcome Banner Banner + Status Badge Group */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3">
            {/* Welcome to Yash's Portfolio Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-200/80 shadow-2xs backdrop-blur-md">
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              </motion.div>
              <span className="text-xs font-bold text-gray-900 tracking-tight">
                Welcome to Yash's Portfolio
              </span>
            </div>

            {/* Status Pulse Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 border border-gray-200/90 shadow-2xs backdrop-blur-md group hover:border-emerald-300 transition-colors">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-gray-800 tracking-tight">
                {PERSONAL_INFO.status}
              </span>
            </div>
          </motion.div>

          {/* Sub-badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50/90 border border-indigo-100/90 px-4 py-1.5 rounded-full shadow-2xs"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            </motion.div>
            <span>{PERSONAL_INFO.badge}</span>
          </motion.div>

          {/* Main Hero Heading Wrapper with Moving Background Animation DIRECTLY Behind Main Text */}
          <motion.div variants={itemVariants} className="relative py-3 my-1 w-full max-w-3xl">
            {/* 1. Moving Liquid Light Blob directly behind main text */}
            <motion.div
              animate={{
                x: ["-30%", "30%", "-30%"],
                y: ["-20%", "20%", "-20%"],
                scale: [0.95, 1.3, 0.95],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 m-auto w-[85%] h-[90%] bg-gradient-to-r from-indigo-300/50 via-purple-300/40 to-pink-300/30 rounded-full blur-3xl pointer-events-none -z-10"
            />

            {/* 2. Secondary Horizontal Light Beam Sweep directly behind main text */}
            <motion.div
              animate={{
                x: ["40%", "-40%", "40%"],
                scale: [0.85, 1.15, 0.85],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 m-auto w-[70%] h-[75%] bg-gradient-to-r from-blue-300/40 via-indigo-400/35 to-violet-300/40 rounded-full blur-2xl pointer-events-none -z-10"
            />

            {/* Main Hero Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.08] relative z-10">
              Building digital experiences that are{" "}
              <span className="gradient-text">simple</span>,{" "}
              <span className="gradient-text">useful</span>, and{" "}
              <span className="accent-gradient-text">memorable</span>.
            </h1>
          </motion.div>

          {/* Supporting Bio */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl font-normal leading-relaxed text-balance"
          >
            {PERSONAL_INFO.bio}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="px-6 py-3.5 rounded-full bg-gray-900 text-white font-semibold text-sm shadow-md hover:bg-indigo-600 hover:shadow-indigo-500/25 transition-colors duration-300"
            >
              View My Work
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="px-6 py-3.5 rounded-full bg-white text-gray-800 font-semibold text-sm border border-gray-200/90 shadow-2xs hover:bg-gray-50 hover:border-gray-300 transition-colors duration-300"
            >
              Let's Connect
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 pt-4 border-t border-gray-200/70 w-full justify-center max-w-xs"
          >
            <motion.a
              whileHover={{ scale: 1.15, y: -2 }}
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full text-gray-600 hover:text-gray-950 hover:bg-white hover:shadow-2xs transition-all duration-200"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.15, y: -2 }}
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full text-gray-600 hover:text-indigo-600 hover:bg-white hover:shadow-2xs transition-all duration-200"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.15, y: -2 }}
              href={PERSONAL_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full text-gray-600 hover:text-pink-600 hover:bg-white hover:shadow-2xs transition-all duration-200"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.15, y: -2 }}
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2.5 rounded-full text-gray-600 hover:text-indigo-600 hover:bg-white hover:shadow-2xs transition-all duration-200"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator with Continuous Floating Animation */}
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mt-14 text-gray-400 flex flex-col items-center gap-1.5 cursor-pointer"
          onClick={() => {
            const aboutSec = document.getElementById("about");
            aboutSec?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Scroll</span>
          <ArrowDown className="w-4 h-4 text-indigo-500" />
        </motion.div>
      </div>
    </section>
  );
}
