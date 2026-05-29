"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-brand-900">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Team Collaboration"
          className="h-full w-full object-cover mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/90 to-transparent"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="h-[2px] w-8 bg-accent-500"></div>
              <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent-500">
                Kariyer
              </span>
            </div>

            <h2 className="mb-6 font-serif text-4xl leading-tight text-white md:text-5xl">
              Geleceği Birlikte <br />
              <span className="italic text-slate-300">İnşa Edelim</span>
            </h2>

            <p className="mb-10 max-w-lg text-lg font-light leading-relaxed text-slate-400">
              Nova Grup ailesine katılarak, farklı sektörlerdeki dinamik ve
              yenilikçi projelerde yer alın, kariyerinize güç katın.
            </p>

            <button className="group flex items-center justify-center gap-3 rounded-none bg-accent-500 px-8 py-4 text-sm font-bold uppercase tracking-wide text-brand-900 transition-colors duration-300 hover:bg-white">
              Açık Pozisyonlar
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
