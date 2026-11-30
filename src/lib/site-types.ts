// Shape of all editable website content. Each top-level key is one row in site_content.
export type Brand = {
  name: string;
  short: string;
  tagline: string;
  logoLight: string;
  logoDark: string;
  footerBlurb: string;
  credit: string;
};
export type Seo = { title: string; description: string };
export type Hours = { id: string; day: string; time: string };
export type Contact = {
  contactPerson: string;
  phone: string;
  secondaryPhone: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  instagram: string;
  instagramHandle: string;
  facebook: string;
  youtube: string;
  address: string;
  shortAddress: string;
  mapQuery: string;
  openDaily: string;
};
export type Slide = { id: string; image: string; alt: string };
export type Hero = { slideInterval: number };
export type TitleText = { id: string; title: string; text: string };
export type HomeStory = {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  quote: string;
  quoteAuthor: string;
  image: string;
  feature1Title: string;
  feature1Text: string;
  feature2Title: string;
  feature2Text: string;
  storyHeading: string;
  storyText: string;
  missionLabel: string;
  missionText: string;
  visionLabel: string;
  visionText: string;
  pillarsHeading: string;
};
export type Offering = { id: string; title: string; description: string };
export type Stat = { id: string; value: string; label: string };
export type BeforeAfter = {
  eyebrow: string;
  title: string;
  subtitle: string;
  before: string;
  after: string;
};
export type PageHeader = { eyebrow: string; title: string; subtitle: string; image: string };
export type PageKey =
  | "about"
  | "services"
  | "portfolio"
  | "gallery"
  | "testimonials"
  | "packages"
  | "blog"
  | "contact";
export type About = {
  brandImage: string;
  visionQuote: string;
  visionGoals: string[];
  missionQuote: string;
  missionGoals: string[];
  promiseTitle: string;
  promiseText: string;
};
export type Leader = {
  id: string;
  name: string;
  role: string;
  eyebrow: string;
  badge: string;
  quote: string;
  story: string;
  image: string;
};
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  image: string;
};
export type Feature = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  text: string;
  points: string[];
};
export type Package = {
  id: string;
  name: string;
  tag: string;
  price: string;
  featured: boolean;
  features: string[];
};
export type Category = { id: string; name: string; slug: string };
export type Project = {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  image: string;
  featured: boolean;
};
export type Photo = { id: string; caption: string; category: string; location: string; image: string };
export type InstaPost = { id: string; image: string; caption: string; url: string };
export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
};
export type Faq = { id: string; question: string; answer: string; category: string };
export type Cta = {
  eyebrow: string;
  headline: string;
  highlight: string;
  subtitle: string;
  perks: string[];
};

export type SiteContent = {
  brand: Brand;
  seo: Seo;
  contact: Contact;
  hours: Hours[];
  hero: Hero;
  slides: Slide[];
  homeStory: HomeStory;
  pillars: TitleText[];
  services: Offering[];
  events: Offering[];
  beforeAfter: BeforeAfter;
  beforeAfterStats: Stat[];
  process: TitleText[];
  pages: Record<PageKey, PageHeader>;
  about: About;
  leadership: Leader[];
  team: TeamMember[];
  why: Feature[];
  verticals: Feature[];
  packages: Package[];
  portfolioCategories: Category[];
  portfolio: Project[];
  galleryCategories: Category[];
  gallery: Photo[];
  galleryHighlights: Feature[];
  instagram: InstaPost[];
  testimonialCategories: Category[];
  testimonialStats: Stat[];
  testimonialCare: Feature[];
  blogCategories: Category[];
  blogs: BlogPost[];
  faq: Faq[];
  cta: Cta;
};

export type ContentKey = keyof SiteContent;

export type PublicTestimonial = {
  id: string;
  name: string;
  partner_name: string | null;
  relationship: string | null;
  location: string | null;
  event_date: string | null;
  category: string | null;
  rating: number;
  review: string;
  image: string | null;
  video_url: string | null;
  featured: boolean;
  created_at: string;
};

export type SiteData = SiteContent & { testimonials: PublicTestimonial[] };
