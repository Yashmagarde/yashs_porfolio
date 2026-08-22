"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { Code, Terminal, Database, Wrench } from "lucide-react";

const CATEGORY_ICONS: Record<string, any> = {
  Programming: Terminal,
  Frontend: Code,
  "Backend / Database": Database,
  "AI / Tools": Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            Skills & Technology Stack
          </h2>
          <p className="text-sm sm:text-base text-gray-500 mt-3 font-normal">
            A curated set of technologies I use to build robust, scalable, and beautifully animated products.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((catGroup, idx) => {
            const IconComponent = CATEGORY_ICONS[catGroup.category] || Code;
            return (
              <motion.div
                key={catGroup.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card p-6 sm:p-7 rounded-3xl bg-white relative overflow-hidden group"
              >
                {/* Decorative subtle background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-transparent to-purple-50/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{catGroup.category}</h3>
                      <p className="text-xs text-gray-400 font-normal">{catGroup.description}</p>
                    </div>
                  </div>
                </div>

                {/* Skill Pills Grid */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {catGroup.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.15 }}
                      className="px-4 py-2 rounded-xl bg-gray-50 border border-gray-200/70 hover:border-indigo-300 hover:bg-white hover:shadow-xs transition-all duration-200 flex items-center gap-2 group/pill"
                    >
                      <span className="text-sm font-semibold text-gray-800 group-hover/pill:text-indigo-600 transition-colors">
                        {skill.name}
                      </span>
                      {skill.badge && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-200/70 text-gray-600 group-hover/pill:bg-indigo-50 group-hover/pill:text-indigo-600 transition-colors">
                          {skill.badge}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
