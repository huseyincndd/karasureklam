"use client";

import { motion } from "motion/react";
import { ArrowRight, Calendar } from "lucide-react";

const newsItems = [
  {
    title: "Nova Madencilik'ten Sürdürülebilir Üretim Yatırımı",
    date: "24 Mayıs 2026",
    category: "Maden",
    image:
      "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Uluslararası Tarım Fuarında Yenilikçi Teknolojilerimizi Tanıttık",
    date: "12 Nisan 2026",
    category: "Tarım",
    image:
      "https://images.unsplash.com/photo-1592982537447-6f29fbde8142?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Yeni Otel Projemiz Antalya'da Kapılarını Açtı",
    date: "03 Mart 2026",
    category: "Turizm",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

export function NewsFeed() {
  return (
    <section className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 flex flex-col items-end justify-between gap-6 sm:flex-row">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-4">
              <div className="h-[1px] w-8 bg-accent-500"></div>
              <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
                Haberler & Duyurular
              </span>
            </div>
            <h2 className="font-serif text-4xl text-brand-900 lg:text-5xl">
              Gruptan Son Gelişmeler
            </h2>
          </div>
          <button className="group flex items-center pb-2 text-xs font-bold uppercase tracking-widest text-brand-900 transition-colors duration-300 hover:text-accent-600">
            Tüm Haberler
            <ArrowRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-2" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex h-full cursor-pointer flex-col"
            >
              <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-sm">
                <div className="absolute inset-0 z-10 bg-brand-900/10 transition-colors duration-500 group-hover:bg-transparent"></div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full scale-100 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 z-20 rounded-sm bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-900">
                  {item.category}
                </div>
              </div>

              <div className="flex flex-grow flex-col">
                <div className="mb-3 flex items-center gap-2 text-xs font-light text-brand-500">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{item.date}</span>
                </div>
                <h3 className="mb-4 line-clamp-2 font-serif text-xl text-brand-900 transition-colors duration-300 group-hover:text-accent-600">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
