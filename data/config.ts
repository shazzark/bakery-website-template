import {
  BakeryConfig,
  ProductItem,
  Testimonial,
  FAQItem,
  DeliveryZone,
  PaymentMethod,
} from "@/lib/types";

export const bakeryConfig: BakeryConfig = {
  name: "Favour's Delight Bakery",
  location: "Angré Château, Abidjan",
  description:
    "Artisanal bakery crafting premium pastries and baked goods with love and quality ingredients",
  phone: "+225 XXXXXXX",
  whatsapp: "+225XXXXXXXXX",
  email: "contact@favourdelight.com",
  openingHours: "7:00 AM - 8:00 PM Daily",
  deliveryZones: [
    {
      id: "zone-1",
      name: "Angré & Cocody",
      minDeliveryTime: 15,
      maxDeliveryTime: 30,
      deliveryFee: 1000,
      areas: ["Angré", "Cocody", "Riviera"],
    },
    {
      id: "zone-2",
      name: "Plateau & Treichville",
      minDeliveryTime: 20,
      maxDeliveryTime: 40,
      deliveryFee: 1500,
      areas: ["Plateau", "Treichville", "Marcory"],
    },
    {
      id: "zone-3",
      name: "Yopougon",
      minDeliveryTime: 25,
      maxDeliveryTime: 50,
      deliveryFee: 2000,
      areas: ["Yopougon", "Abobo", "Anyama"],
    },
  ],
  paymentMethods: [
    {
      id: "mtn",
      name: "MTN Money",
      description: "Fast mobile money payment",
      icon: "phone",
    },
    {
      id: "moov",
      name: "Moov Money",
      description: "Moov mobile payment",
      icon: "phone",
    },
    {
      id: "cash",
      name: "Cash on Delivery",
      description: "Pay when your order arrives",
      icon: "banknote",
    },
  ],
};

export const products: ProductItem[] = [
  {
    id: "chin-chin",
    name: "Chin Chin",
    description:
      "Crispy, golden fried pastry snacks with a perfect crunch. A classic Nigerian favorite.",
    price: 2500,
    category: "Snacks",
    image: "/images/products/chin-chin.jpg",
    popular: true,
    tags: ["fried", "crispy", "savory"],
  },
  {
    id: "doughnuts",
    name: "Fresh Doughnuts",
    description:
      "Fluffy homemade doughnuts glazed to perfection. Available in plain, chocolate, and cinnamon.",
    price: 3500,
    category: "Donuts",
    image: "/images/products/doughnuts.jpg",
    popular: true,
    tags: ["sweet", "gluten-free-option", "fresh"],
  },
  {
    id: "puff-puff",
    name: "Puff Puff",
    description:
      "Soft, fluffy fried balls of dough. Perfect with spicy sauce or served plain.",
    price: 2000,
    category: "Fried Snacks",
    image: "/images/products/puff-puff.jpg",
    popular: true,
    tags: ["fried", "fluffy", "street-food"],
  },
  {
    id: "egg-roll",
    name: "Egg Roll",
    description:
      "Crispy spring rolls filled with eggs and vegetables. Golden and delicious.",
    price: 3000,
    category: "Appetizers",
    image: "/images/products/egg-roll.jpg",
    tags: ["crispy", "vegetarian-friendly", "protein-rich"],
  },
  {
    id: "meat-pie",
    name: "Meat Pie",
    description:
      "Savory pastry filled with spiced meat and vegetables. A satisfying treat.",
    price: 4000,
    category: "Pastries",
    image: "/images/products/meat-pie.jpg",
    popular: true,
    tags: ["savory", "hearty", "protein"],
  },
  {
    id: "samosa",
    name: "Samosa",
    description:
      "Triangular pastry pockets filled with spiced potato and meat filling.",
    price: 2500,
    category: "Appetizers",
    image: "/images/products/samosa.jpg",
    tags: ["savory", "spiced", "crispy"],
  },
  {
    id: "shawarma",
    name: "Shawarma",
    description:
      "Delicious Middle Eastern wrap with seasoned meat, vegetables, and special sauce.",
    price: 5500,
    category: "Wraps",
    image: "/images/products/shawarma.jpg",
    popular: true,
    tags: ["protein-rich", "filling", "savory"],
  },
  {
    id: "burgers",
    name: "Premium Burgers",
    description:
      "Juicy homemade burgers with fresh ingredients and house-made sauce.",
    price: 6000,
    category: "Burgers",
    image: "/images/products/burgers.jpg",
    tags: ["hearty", "beef", "comfort-food"],
  },
  {
    id: "parfait",
    name: "Parfait",
    description:
      "Elegant layered dessert with fresh fruits, cream, and granola. A show-stopping treat.",
    price: 4500,
    category: "Desserts",
    image: "/images/products/parfait.jpg",
    tags: ["sweet", "fruity", "elegant", "vegetarian"],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Ama Osei",
    role: "Regular Customer",
    content:
      "Favour's Delight is my go-to bakery! The quality is always consistent, and everything tastes fresh and delicious. Best prices in Abidjan.",
    avatar: "/images/testimonials/avatar-1.jpg",
    rating: 5,
  },
  {
    id: "testimonial-2",
    name: "Kofi Mensah",
    role: "Food Blogger",
    content:
      "I was blown away by the attention to detail in every pastry. This bakery takes pride in their craft. Highly recommended!",
    avatar: "/images/testimonials/avatar-2.jpg",
    rating: 5,
  },
  {
    id: "testimonial-3",
    name: "Zainab Ahmed",
    role: "Corporate Client",
    content:
      "We order from Favour's for all our office events. The catering service is professional, and guests always ask for them back.",
    avatar: "/images/testimonials/avatar-3.jpg",
    rating: 5,
  },
  {
    id: "testimonial-4",
    name: "Emmanuel Okonkwo",
    role: "Loyal Customer",
    content:
      "The WhatsApp ordering is so convenient. Delivery is fast, and the packaging keeps everything fresh.",
    avatar: "/images/testimonials/avatar-4.jpg",
    rating: 5,
  },
];

export const faqs: FAQItem[] = [
  {
    id: "faq-1",
    question: "What are your delivery times?",
    answer:
      "Delivery times vary by zone. Angré and Cocody take 15-30 minutes, Plateau and Treichville take 20-40 minutes, and Yopougon takes 25-50 minutes. Orders are processed within 10-15 minutes.",
  },
  {
    id: "faq-2",
    question: "Do you accept custom orders?",
    answer:
      "Yes! We accept custom orders for special occasions. Contact us via WhatsApp or phone at least 24 hours in advance for bulk orders or special requests.",
  },
  {
    id: "faq-3",
    question: "What payment methods do you accept?",
    answer:
      "We accept MTN Money, Moov Money, and Cash on Delivery. Simply choose your preferred method when placing your order.",
  },
  {
    id: "faq-4",
    question: "Are your products fresh daily?",
    answer:
      "Absolutely! We bake fresh daily starting from 6 AM. All our products are made with premium ingredients and no preservatives.",
  },
  {
    id: "faq-5",
    question: "Do you have dietary options?",
    answer:
      "We offer vegetarian and vegan-friendly options. Gluten-free requests can be accommodated with advance notice.",
  },
  {
    id: "faq-6",
    question: "Can I place bulk orders?",
    answer:
      "Yes! We offer special pricing for bulk orders. Contact us directly via WhatsApp for quotes on large quantities.",
  },
];
