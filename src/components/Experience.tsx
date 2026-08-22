"use client";

import { motion } from "framer-motion";
import { TIMELINE } from "@/data/portfolioData";
import { Calendar, Tag } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            <span>Journey & Timeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            Development Experience
          </h2>
          <p className="text-sm text-gray-500 mt-2 font-normal">
            Key milestones from starting code foundations to engineering AI production applications.
          </p>
        </motion.div>

        {/* Timeline Line Container */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-100 space-y-12 my-4">
          {TIMELINE.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Glowing Node Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-indigo-600 shadow-sm group-hover:scale-125 group-hover:bg-indigo-600 transition-all duration-300">
                <div className="w-full h-full rounded-full bg-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Card Container */}
              <div className="glass-card p-6 sm:p-7 rounded-3xl bg-white border border-gray-200/80 shadow-2xs hover:shadow-md hover:border-indigo-200 transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.year}</span>
                  </span>
                  <span className="text-xs font-semibold text-gray-400">{item.subtitle}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 tracking-tight mt-1">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 mt-2.5 leading-relaxed font-normal">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-gray-100">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-gray-100 text-gray-700"
                    >
                      <Tag className="w-2.5 h-2.5 text-indigo-500" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
