"use client";

import { motion } from "motion/react";
import { Leaf, Droplets, Sun } from "lucide-react";

export function Sustainability() {
  return (
    <section className="relative overflow-hidden bg-brand-900 py-24 text-brand-50 lg:py-32">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-5 mix-blend-luminosity"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <div className="mb-6 flex items-center justify-center gap-4">
            <div className="h-[1px] w-8 bg-accent-500"></div>
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Sürdürülebilirlik
            </span>
            <div className="h-[1px] w-8 bg-accent-500"></div>
          </div>
          <h2 className="mb-6 font-serif text-4xl text-white md:text-5xl">
            Daha İyi Bir Gelecek İçin
          </h2>
          <p className="text-lg font-light text-slate-300">
            Tüm faaliyet alanlarımızda çevreye duyarlı, topluma faydalı ve
            sürdürülebilir iş modelleri geliştiriyoruz. Doğal kaynakları koruma
            bilinciyle hareket ediyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              icon: Leaf,
              title: "Yeşil Enerji",
              desc: "Tesislerimizin tamamında yenilenebilir enerji kaynaklarına yatırımlarımızı artırarak karbon ayak izimizi minimize ediyoruz.",
            },
            {
              icon: Droplets,
              title: "Su Yönetimi",
              desc: "Maden ve tarım alanlarımızda ileri teknoloji sulama ve geri kazanım sistemleri ile endüstriyel su döngüsünü optimize ediyoruz.",
            },
            {
              icon: Sun,
              title: "Doğaya Saygı",
              desc: "Saha faaliyetlerimizin ardında doğanın kendini yenilemesine olanak sağlayan rehabilitasyon projelerini ivedilikle hayata geçiriyoruz.",
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="rounded-sm border border-white/10 bg-white/5 p-10 transition-colors hover:bg-white/10"
              >
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-accent-500/20 bg-accent-500/10">
                  <Icon
                    className="h-6 w-6 text-accent-500"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="mb-4 font-serif text-2xl text-white">
                  {item.title}
                </h3>
                <p className="font-light leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
