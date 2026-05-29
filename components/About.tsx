"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function About() {
  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative w-full lg:w-1/2"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                alt="Corporate Leadership"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-900/10 mix-blend-overlay"></div>
            </div>
            <div className="absolute -bottom-8 -right-8 -z-10 hidden h-64 w-64 rounded-sm border border-brand-100 bg-brand-50 md:block"></div>
            <div className="absolute -top-8 -left-8 -z-10 hidden h-32 w-32 rounded-full bg-accent-500/10 blur-xl md:block"></div>

            <div className="absolute -bottom-6 -right-6 max-w-[240px] rounded-sm bg-brand-900 p-8 text-white shadow-2xl lg:-bottom-12 lg:-right-12">
              <div className="mb-2 font-serif text-5xl text-accent-500">25+</div>
              <div className="text-sm font-light tracking-wide">
                Yıllık Güven ve Kurumsal Deneyim
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="h-[2px] w-8 bg-accent-500"></div>
              <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
                Hakkımızda
              </span>
            </div>

            <h2 className="mb-6 font-serif text-4xl leading-tight text-brand-900 lg:text-5xl">
              Sürdürülebilir büyüme ile <br />
              değer yaratıyoruz.
            </h2>

            <p className="mb-8 font-light leading-relaxed text-brand-600/80">
              Yarım asırlık tecrübesiyle köklü geçmişinden güç alan Nova Grup,
              farklı sektörlerdeki vizyoner yatırımlarıyla Türkiye ve dünya
              ekonomisine değer katmaktadır. Madencilikten tarıma, teknolojiden
              turizme uzanan geniş bir yelpazede, yenilikçi yaklaşımımız ve
              sürdürülebilirlik odaklı stratejilerimizle geleceği inşa
              ediyoruz.
            </p>

            <ul className="mb-10 space-y-4">
              {[
                "Çevreye Duyarlı Çözümler",
                "İnovasyon Odaklı Yatırımlar",
                "Global Standartlarda Kalite",
                "Güçlü Özsermaye ve İstihdam",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent-600" />
                  <span className="font-medium text-brand-800">{item}</span>
                </li>
              ))}
            </ul>

            <button className="group flex items-center text-xs font-bold uppercase tracking-widest text-brand-900 transition-colors duration-300 hover:text-accent-600">
              Kurumsal Hikayemiz
              <ArrowRight className="ml-3 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-2" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
