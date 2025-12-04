
export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Destination {
  id: number;
  country: string;
  imageUrl: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum NavItem {
  HOME = 'home',
  ABOUT = 'about',
  DESTINATIONS = 'destinations', // Was Projects
  SERVICES = 'services',
  TESTIMONIALS = 'testimonials',
  CONTACT = 'contact'
}
