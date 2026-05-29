import {
  Pickaxe,
  Wheat,
  ShoppingBag,
  Palmtree,
  Car,
  Cpu,
  Building2,
  type LucideIcon,
} from "lucide-react";

export interface Sector {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
}

export const sectorsData: Sector[] = [
  {
    id: "maden",
    title: "Madencilik",
    description:
      "Sürdürülebilir üretim standartlarıyla maden kaynaklarını verimli şekilde işliyor, çevresel rehabilitasyon projeleriyle sektöre öncülük ediyoruz.",
    tags: ["Üretim", "İhracat", "ESG"],
    icon: Pickaxe,
  },
  {
    id: "tarim",
    title: "Tarım ve Gıda",
    description:
      "Akıllı tarım teknolojileri ve entegre gıda işleme tesislerimizle tarladan sofraya güvenilir, izlenebilir ürünler sunuyoruz.",
    tags: ["Organik", "Teknoloji", "Gıda"],
    icon: Wheat,
  },
  {
    id: "perakende",
    title: "Perakende & Tekstil",
    description:
      "Ulusal ve uluslararası perakende ağımız ile tekstil üretiminde kalite ve tasarımı bir araya getirerek global pazarlara açılıyoruz.",
    tags: ["Moda", "Perakende", "İhracat"],
    icon: ShoppingBag,
  },
  {
    id: "turizm",
    title: "Turizm İşletmeleri",
    description:
      "Otel, konaklama ve deneyim odaklı turizm yatırımlarımızla misafir memnuniyetini ve sürdürülebilir turizmi ön planda tutuyoruz.",
    tags: ["Otel", "Konaklama", "Deneyim"],
    icon: Palmtree,
  },
  {
    id: "mobility",
    title: "Filo & Mobility",
    description:
      "Kurumsal filo yönetimi ve mobilite çözümleriyle lojistik verimliliği artırıyor, yeşil dönüşüme uyumlu araç filoları geliştiriyoruz.",
    tags: ["Filo", "Lojistik", "Mobilite"],
    icon: Car,
  },
  {
    id: "bilisim",
    title: "Bilişim Teknolojileri",
    description:
      "Dijital dönüşüm, yazılım ve altyapı yatırımlarıyla grup şirketlerinin operasyonel mükemmelliğini destekliyoruz.",
    tags: ["Yazılım", "Altyapı", "İnovasyon"],
    icon: Cpu,
  },
  {
    id: "yatirim",
    title: "Kurumsal Yatırımlar",
    description:
      "Çeşitlendirilmiş portföy stratejimizle yeni nesil iş modellerine yatırım yaparak uzun vadeli değer yaratıyoruz.",
    tags: ["Portföy", "Büyüme", "Strateji"],
    icon: Building2,
  },
];
