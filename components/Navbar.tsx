"use client";

import { Building2, Menu, X, MapPin, Phone, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Kurumsal", href: "#" },
    { name: "Faaliyet Alanlarımız", href: "#sektorler" },
    { name: "Sürdürülebilirlik", href: "#" },
    { name: "Kariyer", href: "#" },
    { name: "İletişim", href: "#iletisim" },
  ];

  return (
    <header className="fixed top-0 z-50 flex w-full flex-col">
      <AnimatePresence>
        {!scrolled && (
          <motion.div
            initial={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="hidden overflow-hidden bg-brand-900 text-slate-300 lg:block"
          >
            <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 text-xs sm:px-6 lg:px-8">
              <div className="flex space-x-6">
                <span className="flex cursor-pointer items-center gap-1.5 transition-colors hover:text-white">
                  <MapPin className="h-3.5 w-3.5" /> Levent, İstanbul
                </span>
                <span className="flex cursor-pointer items-center gap-1.5 transition-colors hover:text-white">
                  <Phone className="h-3.5 w-3.5" /> +90 (212) 555 00 00
                </span>
              </div>
              <div className="flex items-center space-x-6">
                <a href="#" className="transition-colors hover:text-white">
                  Yatırımcı İlişkileri
                </a>
                <a href="#" className="transition-colors hover:text-white">
                  Medya
                </a>
                <div className="ml-2 flex items-center gap-3 border-l border-brand-800 pl-6">
                  <span className="cursor-pointer font-medium text-white">
                    TR
                  </span>
                  <a href="#" className="transition-colors hover:text-white">
                    EN
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-white py-2 shadow-lg shadow-brand-900/5"
            : "border-b border-brand-100 bg-white/95 py-4 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="group flex shrink-0 cursor-pointer items-center gap-3">
              <div className="flex h-10 w-10 transform items-center justify-center rounded-sm bg-brand-900 transition-transform group-hover:scale-105">
                <Building2 className="h-5 w-5 text-accent-500" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-bold leading-none tracking-widest text-brand-900">
                  NOVA
                </span>
                <span className="mt-1 font-sans text-[9px] font-medium uppercase tracking-[0.3em] text-accent-600">
                  Kurumsal
                </span>
              </div>
            </div>

            <div className="hidden items-center space-x-1 lg:flex">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group relative flex items-center gap-1 px-4 py-2 text-[12px] font-semibold uppercase tracking-wider text-brand-800 transition-colors hover:text-accent-600"
                >
                  {link.name}
                  {(link.name === "Kurumsal" ||
                    link.name === "Faaliyet Alanlarımız") && (
                    <ChevronDown className="h-3 w-3 text-brand-400 group-hover:text-accent-600" />
                  )}
                  <span className="absolute right-4 bottom-0 left-4 h-0.5 origin-center scale-x-0 bg-accent-500 transition-transform duration-300 group-hover:scale-x-100"></span>
                </a>
              ))}
            </div>

            <div className="ml-2 hidden items-center border-l border-brand-100 pl-6 lg:flex">
              <button className="bg-brand-900 px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-md transition-colors duration-300 hover:bg-accent-500 hover:text-brand-900">
                Bize Ulaşın
              </button>
            </div>

            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-brand-900 hover:text-accent-600 focus:outline-none"
              >
                {isOpen ? (
                  <X className="h-7 w-7" />
                ) : (
                  <Menu className="h-7 w-7" />
                )}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full w-full border-b border-brand-100 bg-white shadow-2xl lg:hidden"
            >
              <div className="space-y-2 px-4 py-6">
                {links.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-4 py-3 text-sm font-semibold uppercase tracking-wider text-brand-900 transition-colors hover:bg-brand-50 hover:text-accent-600"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="px-4 pt-4">
                  <button className="w-full bg-brand-900 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-accent-500">
                    Bize Ulaşın
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
