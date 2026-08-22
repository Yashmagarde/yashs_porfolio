"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/data/portfolioData";
import { Code2, Sparkles, Layout, Palette } from "lucide-react";

const ICON_MAP: Record<string, any> = {
  Code2,
  Sparkles,
  Layout,
  Palette,
};

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            <span>What I Do</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            Services & Expertise
          </h2>
          <p className="text-sm text-gray-500 mt-2 font-normal">
            Specialized capabilities engineered to transform product vision into modern digital tools.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SERVICES.map((service, index) => {
            const IconComponent = ICON_MAP[service.iconName] || Code2;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card p-7 rounded-3xl bg-white border border-gray-200/80 shadow-2xs hover:shadow-lg hover:border-indigo-200 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="p-3.5 rounded-2xl bg-indigo-50 text-indigo-600 w-fit group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 mb-5">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-400 group-hover:text-indigo-600 transition-colors">
                  <span>Learn More</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
