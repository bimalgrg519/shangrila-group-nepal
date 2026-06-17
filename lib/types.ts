export interface Division {
  id: string;
  index: string;
  name: string;
  description: string;
  services: string[];
  href: string;
}

export interface NewsArticle {
  id: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  img: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface GlanceStat {
  value: string;
  label: string;
}

export interface WhyItem {
  num: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  tag: string;
  title: string;
  img: string;
  layout?: "tall" | "wide";
}
