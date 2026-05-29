import { Building2, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="iletisim"
      className="border-t border-brand-800 bg-brand-900 pt-24 pb-12 text-slate-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-20 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 lg:pr-8">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-white/10 bg-white/5">
                <Building2 className="h-6 w-6 text-accent-500" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-bold leading-none tracking-widest text-white">
                  NOVA
                </span>
                <span className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-accent-500">
                  Grup
                </span>
              </div>
            </div>
            <p className="mb-8 max-w-sm text-sm font-light leading-relaxed text-slate-400">
              Yarım asırlık tecrübesiyle köklü geçmişinden güç alan Nova Grup,
              farklı sektörlerdeki benzersiz vizyoner yatırımlarıyla Türkiye
              vizyonuna değer katmaya devam ediyor.
            </p>
            <div className="flex gap-4">
              {["IN", "TW", "FB"].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center border border-white/10 text-xs transition-colors hover:border-accent-500 hover:text-accent-500"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-8 flex items-center gap-4 font-serif text-lg text-white">
              <span className="h-[1px] w-6 bg-accent-500"></span>
              Grup Şirketleri
            </h4>
            <ul className="space-y-4 text-sm font-light">
              {[
                "Nova Madencilik A.Ş.",
                "Nova Tarım ve Gıda",
                "Nova Perakende & Tekstil",
                "Nova Turizm İşletmeleri",
                "Nova Filo & Mobility",
                "Nova Bilişim Teknolojileri",
              ].map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="group flex w-fit items-center gap-2 transition-colors hover:text-white"
                  >
                    <ArrowUpRight className="h-3 w-3 -translate-x-2 text-accent-500 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-8 flex items-center gap-4 font-serif text-lg text-white">
              <span className="h-[1px] w-6 bg-accent-500"></span>
              Kurumsal
            </h4>
            <ul className="space-y-4 text-sm font-light">
              {[
                "Hakkımızda",
                "Yönetim Kurulu",
                "Yatırımcı İlişkileri",
                "Sürdürülebilirlik",
                "İnsan Kaynakları",
              ].map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="group flex w-fit items-center gap-2 transition-colors hover:text-white"
                  >
                    <ArrowUpRight className="h-3 w-3 -translate-x-2 text-accent-500 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-8 flex items-center gap-4 font-serif text-lg text-white">
              <span className="h-[1px] w-6 bg-accent-500"></span>
              İletişim Merkezleri
            </h4>
            <ul className="space-y-6 text-sm font-light">
              <li className="flex gap-4">
                <div className="mt-1">
                  <MapPin
                    className="h-5 w-5 shrink-0 text-accent-500"
                    strokeWidth={1.5}
                  />
                </div>
                <span className="leading-relaxed">
                  Genel Müdürlük
                  <br />
                  Levent Mah. Büyükdere Cad. No:199
                  <br />
                  Şişli, İstanbul
                </span>
              </li>
              <li className="group flex w-fit cursor-pointer items-center gap-4">
                <Phone
                  className="h-5 w-5 shrink-0 text-accent-500"
                  strokeWidth={1.5}
                />
                <span className="transition-colors group-hover:text-white">
                  +90 (212) 555 00 00
                </span>
              </li>
              <li className="group flex w-fit cursor-pointer items-center gap-4">
                <Mail
                  className="h-5 w-5 shrink-0 text-accent-500"
                  strokeWidth={1.5}
                />
                <span className="transition-colors group-hover:text-white">
                  info@novagrup.com.tr
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs font-light tracking-wide text-slate-500">
            © {new Date().getFullYear()} NOVA GRUP. Tüm hakları saklıdır.
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-xs font-light tracking-wide text-slate-500">
            <a href="#" className="transition-colors hover:text-white">
              KVKK Aydınlatma Metni
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Kullanım Koşulları
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Çerez Politikası
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Bilgi Toplumu Hizmetleri
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
