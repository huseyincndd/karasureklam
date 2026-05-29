"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export function Hero() {
  return (
    <div className="relative flex min-h-screen flex-col justify-center bg-brand-50 pt-24 lg:pt-0">
      <div className="absolute inset-0 z-0 hidden lg:block">
        <div className="grid h-full grid-cols-2">
          <div className="bg-brand-50"></div>
          <div className="relative">
            <div className="absolute inset-0 z-10 bg-brand-900/10 mix-blend-multiply"></div>
            <img
              src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2560&q=80"
              alt="Corporate Building"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-grow flex-col justify-center px-4 sm:px-6 lg:py-32 lg:px-8">
        <div className="flex h-full flex-col justify-center lg:w-[55%] lg:pr-16 xl:pr-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div className="mb-8 flex items-center gap-4">
              <div className="h-[2px] w-12 bg-accent-500"></div>
              <span className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-brand-600">
                Global Vizyon, Yerel Güç
              </span>
            </div>

            <h1 className="mb-8 font-serif text-5xl leading-[1.1] text-brand-900 sm:text-6xl md:text-7xl">
              Geleceği <br />
              <span className="font-light italic text-brand-500">Bugünden</span>
              <br />
              İnşa Ediyoruz.
            </h1>

            <p className="mb-12 max-w-xl text-lg font-light leading-relaxed text-brand-600">
              Maden, tarım, sürdürülebilir gıda, perakende, turizm, bilişim ve
              mobilite çözümleri ile geniş yelpazede değer üretiyor, köklü
              ilkelerimizle ülke ekonomisine yön veriyoruz.
            </p>

            <div className="mb-16 flex flex-col items-center gap-6 sm:flex-row lg:mb-0">
              <button className="group flex w-full items-center justify-center gap-3 rounded-none bg-brand-900 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-800 sm:w-auto">
                Sektörlerimizi Keşfedin
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="w-full rounded-none border border-brand-200 bg-transparent px-8 py-4 text-sm font-bold uppercase tracking-wide text-brand-900 transition-colors hover:bg-brand-100 sm:w-auto">
                Kurumsal Profil
              </button>
            </div>

            <div className="relative mb-8 h-[400px] w-full overflow-hidden rounded-sm lg:hidden">
              <div className="absolute inset-0 z-10 bg-brand-900/10 mix-blend-multiply"></div>
              <img
                src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Corporate Building"
                className="h-full w-full object-cover"
              />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-2 gap-8 border-t border-brand-200 pt-8 lg:grid-cols-4 lg:gap-12 lg:pt-16"
            >
              {[
                { label: "Aktif Sektör", value: "7+" },
                { label: "Çalışan", value: "5K+" },
                { label: "Ülkeye İhracat", value: "42" },
                { label: "Yıllık Deneyim", value: "25" },
              ].map((stat, idx) => (
                <div key={idx} className="flex flex-col items-start">
                  <div className="mb-1 font-display text-3xl font-light text-brand-900">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-brand-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
