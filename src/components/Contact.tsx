"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import { LinkedinIcon } from "@/components/SocialIcons";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 px-4 relative overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center">
        <div className="w-[600px] h-[600px] bg-gradient-to-tr from-indigo-100/60 via-purple-100/40 to-blue-100/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="glass-card rounded-3xl p-8 sm:p-12 text-center bg-white/80 border border-gray-200/90 shadow-xl relative overflow-hidden"
        >
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight max-w-xl mx-auto">
            Have an idea? <br />
            <span className="accent-gradient-text">Let's build it.</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 mt-4 max-w-xl mx-auto font-normal leading-relaxed">
            I'm always open to interesting projects, collaborations, and engineering opportunities.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-6 py-3.5 rounded-full bg-gray-900 text-white font-bold text-sm shadow-md hover:bg-indigo-600 transition-all duration-300 flex items-center gap-2 group"
            >
              <Mail className="w-4 h-4" />
              <span>Send Me an Email</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-white text-gray-900 font-semibold text-sm border border-gray-200 shadow-2xs hover:bg-gray-50 transition-all duration-300 flex items-center gap-2"
            >
              <LinkedinIcon className="w-4 h-4 text-indigo-600" />
              <span>Connect on LinkedIn</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="px-5 py-3.5 rounded-full bg-gray-100/80 text-gray-700 font-medium text-xs hover:bg-gray-200/80 transition-all duration-200 flex items-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-gray-500" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Direct Email Display */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-semibold text-gray-500">
            <span>Direct Email: <strong className="text-gray-900">{PERSONAL_INFO.email}</strong></span>
            <span className="hidden sm:inline">•</span>
            <span>Location: <strong className="text-gray-900">{PERSONAL_INFO.location}</strong></span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
