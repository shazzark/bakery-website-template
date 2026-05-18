export interface ProductItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
  tags?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  minDeliveryTime: number;
  maxDeliveryTime: number;
  deliveryFee: number;
  areas: string[];
}

export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface BakeryConfig {
  name: string;
  location: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  openingHours: string;
  deliveryZones: DeliveryZone[];
  paymentMethods: PaymentMethod[];
}
