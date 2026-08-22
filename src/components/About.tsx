"use client";

import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { GraduationCap, Code, Cpu, Sparkles, BookOpen } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: GraduationCap,
      title: "CS Engineering Student",
      desc: "School of Information Technology, RGPV Bhopal",
    },
    {
      icon: Code,
      title: "Fullstack Web Developer",
      desc: "Specialized in Next.js, React & TypeScript",
    },
    {
      icon: Cpu,
      title: "AI Integrations",
      desc: "Building with Gemini API & Generative Models",
    },
    {
      icon: Sparkles,
      title: "UI/UX & Motion Design",
      desc: "Obsessed with micro-interactions & fluid UX",
    },
  ];

  return (
    <section id="about" className="py-24 px-4 bg-white/50 border-y border-gray-100 relative">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Sticky Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-4 flex flex-col gap-3 md:sticky md:top-28"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-600">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              <span>About Me</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 leading-tight">
              Driven by curiosity & clean engineering.
            </h2>
            <p className="text-sm text-gray-500 font-normal leading-relaxed">
              Combining core Computer Science fundamentals with modern frontend motion.
            </p>
          </motion.div>

          {/* Right Column: Bio Paragraphs & Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-8 flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4 text-base sm:text-lg text-gray-700 font-normal leading-relaxed">
              {PERSONAL_INFO.detailedAbout.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Core Pillars / Focus Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="p-4 rounded-2xl glass-card flex items-start gap-3 bg-white"
                  >
                    <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Section */}
        <div className="mt-16 pt-12 border-t border-gray-200/80">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {PERSONAL_INFO.stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white border border-gray-200/70 shadow-2xs hover:border-indigo-200 hover:shadow-md transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                  <span className="accent-gradient-text">{stat.value}</span>
                </div>
                <div className="text-sm font-semibold text-gray-800 mt-1">{stat.label}</div>
                <div className="text-xs text-gray-400 mt-0.5 font-medium">{stat.note}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
