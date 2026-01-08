
export interface Plan {
  id: string;
  name: string;
  duration: string;
  price: string;
  benefits: string[];
  isHighlighted?: boolean;
}

export interface BusinessHours {
  day: string;
  hours: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}
