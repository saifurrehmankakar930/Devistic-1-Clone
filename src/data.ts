import { ServiceItem, ProjectItem, ProcessItem, TestimonialItem, BenefitItem, AwardItem } from "./types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "service-1",
    iconName: "TrendingUp",
    title: "Boost Digital Presence & Visibility",
    description: "Accelerate your market authority, capture qualified leads, and grow organic traffic through modern, data-driven optimization strategies."
  },
  {
    id: "service-2",
    iconName: "Code",
    title: "Mobile App & Web Development",
    description: "Architecting high-performance, responsive native apps and fast web applications built using cutting-edge technologies and architectures."
  },
  {
    id: "service-3",
    iconName: "Palette",
    title: "UI/UX Design from Professionals",
    description: "Crafting intuitive digital experiences that combine seamless usability with gorgeous visual assets designed to captivate your audience."
  },
  {
    id: "service-4",
    iconName: "PenTool",
    title: "Designing & Branding Solutions",
    description: "Forging dynamic brand identities, logos, and high-impact custom assets that tell your unique story and scale your industry footprint."
  }
];

export const PORTFOLIO_DATA: ProjectItem[] = [
  {
    id: "portfolio-1",
    title: "Next-Gen Enterprise Digital Strategy",
    category: "Digital Strategy",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    colSpanClass: "md:col-span-2",
    numberWatermark: "01"
  },
  {
    id: "portfolio-2",
    title: "Omnichannel E-Commerce Ecosystem",
    category: "Web & App Development",
    imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600&auto=format&fit=crop",
    colSpanClass: "md:col-span-1",
    numberWatermark: "02"
  },
  {
    id: "portfolio-3",
    title: "Fintech Mobile Wealth Management",
    category: "UI/UX Design",
    imageUrl: "https://images.unsplash.com/photo-1616077168712-fc6c788bc4ee?q=80&w=600&auto=format&fit=crop",
    colSpanClass: "md:col-span-1",
    numberWatermark: "03"
  },
  {
    id: "portfolio-4",
    title: "Brand Redesign & Marketing Assets",
    category: "Graphic Design",
    imageUrl: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=600&auto=format&fit=crop",
    colSpanClass: "md:col-span-1",
    numberWatermark: "04"
  },
  {
    id: "portfolio-5",
    title: "Neural Content Engine & Growth Matrix",
    category: "AI-Powered Digital Growth",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop",
    colSpanClass: "md:col-span-1",
    numberWatermark: "05"
  }
];

export const PROCESS_DATA: ProcessItem[] = [
  {
    id: "process-1",
    number: "01",
    title: "Research",
    description: "Deep dive into target demographics, brand vision, competitor gaps, and critical technical benchmarks before crafting a line of code."
  },
  {
    id: "process-2",
    number: "02",
    title: "Concept",
    description: "Simulating layouts, visual mood boards, wireframes, and prototype paradigms that capture the core interactive essence of your concept."
  },
  {
    id: "process-3",
    number: "03",
    title: "Implement",
    description: "Iteratively building with production-ready, bulletproof architectures and high-impact visual design models engineered to scale seamlessly."
  },
  {
    id: "process-4",
    number: "04",
    title: "Handover",
    description: "Systematic performance testing, SEO compliance audit, deployment to live frameworks, and dedicated hand-off support documentation."
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "testimonial-1",
    name: "Michel Dark",
    role: "CEO, NexaCorp Systems",
    avatarInitials: "MD",
    rating: 5,
    quote: "Devistic completely revamped our user flow, escalating our conversions by over 140% in less than three months. Their technical precision is outstanding."
  },
  {
    id: "testimonial-2",
    name: "Micky James",
    role: "Founder, Zenith Retail",
    avatarInitials: "MJ",
    rating: 5,
    quote: "The mobile app they built is incredibly fast and received perfect reviews on launch day. Working with their creative engineering studio is a literal cheat code!"
  },
  {
    id: "testimonial-3",
    name: "Alex Hales",
    role: "Marketing Director, Orion Brands",
    avatarInitials: "AH",
    rating: 4,
    quote: "Their designers are elite. They didn't just give us layouts; they designed an entire sensory brand language that has redefined our company footprint."
  }
];

export const BENEFITS_DATA: BenefitItem[] = [
  {
    id: "benefit-1",
    title: "Business Innovation",
    description: "Pioneering creative solutions that solve complex operations and convert standard products into premium commercial assets.",
    iconName: "Lightbulb"
  },
  {
    id: "benefit-2",
    title: "Search Engine Optimization",
    description: "Laser-focused metadata structural optimization, rich schemas, and speed boosts to keep you ranking permanently on Page 1.",
    iconName: "Search"
  },
  {
    id: "benefit-3",
    title: "Thinking Differently",
    description: "Refusing cookie-cutter templates in favor of bespoke layout designs, interactive animations, and gorgeous modern aesthetics.",
    iconName: "Brain"
  }
];

export const AWARDS_DATA: AwardItem[] = [
  {
    id: "award-1",
    title: "Innovation Awards",
    year: "2024",
    category: "Best Digital Agency",
    iconName: "Trophy"
  },
  {
    id: "award-2",
    title: "Excellence in Development",
    year: "2023",
    category: "High-Performance Architectures",
    iconName: "Star"
  },
  {
    id: "award-3",
    title: "Creative Design Awards",
    year: "2023",
    category: "Best Agency UI/UX",
    iconName: "Award"
  }
];
