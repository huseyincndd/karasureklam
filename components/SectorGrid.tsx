"use client";

import { motion } from "motion/react";
import { sectorsData } from "@/data/sectors";
import { ArrowRight } from "lucide-react";

export function SectorGrid() {
  return (
    <section id="sektorler" className="bg-brand-50 py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-20 flex flex-col items-end justify-between gap-8 lg:flex-row">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-4">
              <div className="h-[1px] w-8 bg-accent-500"></div>
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                Faaliyet Alanlarımız
              </span>
            </div>
            <h2 className="font-serif text-4xl leading-tight text-brand-900 md:text-5xl lg:text-6xl">
              Geleceği şekillendiren <br />
              <span className="italic text-brand-600">yatırımlar.</span>
            </h2>
          </div>
          <p className="max-w-md text-lg font-light text-brand-600/80 lg:mb-2">
            Farklı dinamiklere sahip sektörlerde yenilikçi bir yaklaşımla değer
            yaratıyor, çeşitlendirilmiş yatırım portföyümüzle güvenle
            büyüyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sectorsData.map((sector, idx) => {
            const Icon = sector.icon;
            return (
              <motion.div
                key={sector.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative flex h-full flex-col border border-brand-100 bg-white transition-all duration-500 hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-900/5"
              >
                <div className="absolute top-0 left-0 z-10 h-1 w-0 bg-accent-500 transition-all duration-500 ease-out group-hover:w-full"></div>

                <div className="flex flex-grow flex-col p-10">
                  <div className="mb-8 flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-none bg-brand-50 transition-colors duration-500 group-hover:bg-brand-900">
                      <Icon
                        className="h-6 w-6 text-brand-900 transition-colors duration-500 group-hover:text-accent-500"
                        strokeWidth={1.5}
                      />
                    </div>
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-widest text-brand-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mb-4 font-serif text-2xl text-brand-900">
                    {sector.title}
                  </h3>

                  <p className="mb-10 flex-grow font-light leading-relaxed text-brand-600/80">
                    {sector.description}
                  </p>

                  <div className="mb-8 flex flex-wrap gap-2">
                    {sector.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-none bg-brand-50 px-3 py-1 text-xs uppercase tracking-wider text-brand-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto border-t border-brand-50 pt-6">
                    <button className="flex items-center text-xs font-semibold uppercase tracking-widest text-brand-900 transition-colors duration-300 group-hover:text-accent-600">
                      Detayları Gör
                      <ArrowRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-2" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
