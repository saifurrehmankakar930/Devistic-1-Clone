export interface ServiceItem {
  id: string;
  iconName: string; // Dynamic icon name from lucide-react
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  colSpanClass?: string;
  numberWatermark: string;
}

export interface ProcessItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatarInitials: string;
  rating: number;
  quote: string;
}

export interface AwardItem {
  id: string;
  title: string;
  year: string;
  category: string;
  iconName: "Award" | "Trophy" | "Crown" | "Star";
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: "Lightbulb" | "Search" | "Brain";
}
