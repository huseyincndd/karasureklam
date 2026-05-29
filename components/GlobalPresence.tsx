"use client";

import { motion } from "motion/react";
import { Globe, MapPin, TrendingUp, Users, Target } from "lucide-react";

export function GlobalPresence() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      ></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="h-[2px] w-8 bg-accent-500"></div>
              <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
                Küresel Etki
              </span>
            </div>

            <h2 className="mb-6 font-serif text-4xl leading-tight text-brand-900 lg:text-5xl">
              42 Ülkede <br />
              <span className="italic text-brand-600">
                Güçlü İzler Bırakıyoruz.
              </span>
            </h2>

            <p className="mb-10 font-light leading-relaxed text-brand-600/80">
              Uluslararası standartlarda üretim kalitemiz ve geniş tedarik
              ağımız sayesinde, Türkiye&apos;den yola çıkarak dünyanın dört bir
              yanına katma değerli ürünler ihraç ediyoruz. Gıda, tekstil, maden
              ve teknoloji ihracatımız ile global pazarda rekabet gücümüzü
              artırıyoruz.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {[
                { icon: Globe, value: "42+", label: "İhracat Ülkesi" },
                { icon: Users, value: "5.000+", label: "Global Çalışan" },
                { icon: TrendingUp, value: "%140", label: "Büyüme İvmesi" },
                { icon: Target, value: "7", label: "Ana Sektör" },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none border border-brand-100 bg-white">
                      <Icon className="h-5 w-5 text-accent-600" />
                    </div>
                    <div>
                      <div className="mb-1 font-serif text-2xl leading-none text-brand-900">
                        {stat.value}
                      </div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-brand-500">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative w-full lg:w-1/2"
          >
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-sm bg-brand-900 p-8 shadow-2xl lg:p-12">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute scale-75 animate-[spin_60s_linear_infinite] rounded-full border border-dashed border-white/10"></div>
                <div className="absolute scale-100 animate-[spin_40s_linear_infinite_reverse] rounded-full border border-white/5"></div>
                <div className="absolute scale-50 animate-[spin_80s_linear_infinite] rounded-full border border-accent-500/20"></div>

                <div className="z-10 text-center">
                  <MapPin className="mx-auto mb-4 h-12 w-12 animate-bounce text-accent-500" />
                  <div className="mx-auto mb-4 h-[1px] w-16 bg-white/20"></div>
                  <div className="font-serif text-xl text-white">
                    Merkez / İstanbul
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
