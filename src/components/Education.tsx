"use client";

import { motion } from "framer-motion";
import { EDUCATION_DATA } from "@/data/portfolioData";
import { GraduationCap, Award, CheckCircle2 } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 bg-white/40 border-y border-gray-100 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
            Education & Academic Track
          </h2>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 rounded-3xl bg-white border border-gray-200/90 shadow-2xs relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-indigo-50 text-indigo-600 shrink-0">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                  {EDUCATION_DATA.year}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight mt-1.5">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="text-sm font-semibold text-gray-700 mt-0.5">
                  {EDUCATION_DATA.institution}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{EDUCATION_DATA.location}</p>
              </div>
            </div>

            {/* Scores Pill Group */}
            <div className="flex flex-wrap md:flex-col gap-3 shrink-0">
              <div className="px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
                <Award className="w-4 h-4 text-indigo-600" />
                <div>
                  <div className="text-xs text-gray-400 font-medium">B.Tech CGPA</div>
                  <div className="text-sm font-extrabold text-gray-900">
                    {EDUCATION_DATA.cgpa}
                  </div>
                </div>
              </div>

              <div className="px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <div>
                  <div className="text-xs text-gray-400 font-medium">12th Senior Sec</div>
                  <div className="text-sm font-extrabold text-gray-900">
                    {EDUCATION_DATA.twelfthPercentage}
                  </div>
                </div>
              </div>

              <div className="px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <div>
                  <div className="text-xs text-gray-400 font-medium">10th Secondary</div>
                  <div className="text-sm font-extrabold text-gray-900">
                    {EDUCATION_DATA.tenthPercentage}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
