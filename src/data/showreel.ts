export interface ShowreelFilm {
  index: string;
  id: string;
  youtubeId: string;
  url: string;
  title: string;
  shortTitle: string;
  client: string;
  clientShort: string;
  category: "FMCG & Festive" | "BFSI & Storytelling" | "FMCG & Culinary" | "TVC & Home";
  format: string;
  runtime: string;
  aspectRatio: "16:9";
  credits: string;
  featured: boolean;
}

export const SHOWREEL_FILMS: ShowreelFilm[] = [
  {
    index: "01",
    id: "milma-onam-sadhya",
    youtubeId: "vmet3X0mNnA",
    url: "https://www.youtube.com/watch?v=vmet3X0mNnA",
    title: "Milma — Onam Sadhya Digital Film (Director's Cut)",
    shortTitle: "Onam Sadhya Digital Film (Director's Cut)",
    client: "Milma (Kerala Co-operative Milk Marketing Federation)",
    clientShort: "Milma",
    category: "FMCG & Festive",
    format: "16:9 Digital Film",
    runtime: "00:51",
    aspectRatio: "16:9",
    credits: "Production: Green Parrot Talkies | Agency: Stark Communications | Director's Cut.",
    featured: true,
  },
  {
    index: "02",
    id: "au-bank-diwali-daily-diaries",
    youtubeId: "eXDZm4cFjZs",
    url: "https://www.youtube.com/watch?v=eXDZm4cFjZs",
    title: "AU Small Finance Bank — Diwali (Daily Diaries)",
    shortTitle: "Diwali (Daily Diaries)",
    client: "AU Small Finance Bank",
    clientShort: "AU Small Finance Bank",
    category: "BFSI & Storytelling",
    format: "16:9 Brand Film",
    runtime: "01:31",
    aspectRatio: "16:9",
    credits: "Daily Diaries Festive Campaign | Production: Green Parrot Talkies.",
    featured: true,
  },
  {
    index: "03",
    id: "au-bank-onam-daily-diaries",
    youtubeId: "djSdo-q3yxE",
    url: "https://www.youtube.com/watch?v=djSdo-q3yxE",
    title: "AU Small Finance Bank — Onam (Daily Diaries)",
    shortTitle: "Onam (Daily Diaries)",
    client: "AU Small Finance Bank",
    clientShort: "AU Small Finance Bank",
    category: "BFSI & Storytelling",
    format: "16:9 Brand Film",
    runtime: "01:26",
    aspectRatio: "16:9",
    credits: "Daily Diaries Onam Campaign | Production: Green Parrot Talkies.",
    featured: true,
  },
  {
    index: "04",
    id: "keralife-coconut-oil",
    youtubeId: "VVgXb5FcRY0",
    url: "https://www.youtube.com/watch?v=VVgXb5FcRY0",
    title: "Keralife Coconut Oil — Commercial Film",
    shortTitle: "Keralife Coconut Oil Commercial",
    client: "Keralife (Mannur Service Co-operative Bank)",
    clientShort: "Keralife",
    category: "FMCG & Culinary",
    format: "16:9 Commercial",
    runtime: "00:36",
    aspectRatio: "16:9",
    credits: "Production: Green Parrot Talkies.",
    featured: true,
  },
  {
    index: "05",
    id: "turbolux-paints-damp-shield",
    youtubeId: "ZTb6E-wp9ss",
    url: "https://www.youtube.com/watch?v=ZTb6E-wp9ss",
    title: "Turbolux Paints — Damp Shield TVC",
    shortTitle: "Damp Shield TVC",
    client: "Turbolux Paints",
    clientShort: "Turbolux Paints",
    category: "TVC & Home",
    format: "16:9 Broadcast TVC",
    runtime: "00:33",
    aspectRatio: "16:9",
    credits: "Featuring Amina Nijam | CBFC Certified TVC | Production: Green Parrot Talkies.",
    featured: true,
  },
];

export const SHOWREEL_CATEGORIES = [
  "All",
  "BFSI & Storytelling",
  "FMCG & Festive",
  "FMCG & Culinary",
  "TVC & Home",
] as const;

export function getYoutubePosterUrl(youtubeId: string, quality: "maxresdefault" | "hqdefault" = "maxresdefault"): string {
  return `https://i.ytimg.com/vi/${youtubeId}/${quality}.jpg`;
}

export function getYoutubeEmbedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
}
