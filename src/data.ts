import { Product } from './types';

export interface BarberService {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
}

export interface BarberStaff {
  id: string;
  name: string;
  role: string;
  rating: number;
  reviews: number;
  avatar: string;
  bio: string;
}

export interface HotelRoom {
  id: string;
  name: string;
  pricePerNight: number;
  maxGuests: number;
  size: string;
  image: string;
  description: string;
  amenities: string[];
}

export interface LoyaltyOffer {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  category: 'barber' | 'grocery' | 'hotel' | 'medico';
}

export const BARBER_SERVICES: BarberService[] = [
  {
    id: 'b1',
    name: 'Signature Cut & Wash',
    price: 45,
    duration: '45 mins',
    description: 'Precision shear & clipper haircut, clarifying hair wash with premium tea tree oil, and professional styling.'
  },
  {
    id: 'b2',
    name: 'Beard Sculpt & Hot Razor',
    price: 35,
    duration: '30 mins',
    description: 'Custom beard shaping, hot towel prep, pre-shave oil therapy, and detailed straight-razor cheek & neck line-up.'
  },
  {
    id: 'b3',
    name: 'The Royal Hot Towel Shave',
    price: 50,
    duration: '50 mins',
    description: 'Classic barber indulgence. Dual hot towels, pre-lather oil, rich badger-brush warm lather, clean double-pass razor shave, and cold stone mask.'
  },
  {
    id: 'b4',
    name: 'The Complete Heritage Package',
    price: 85,
    duration: '75 mins',
    description: 'Our ultimate grooming ritual: Signature Cut, Detailed Beard Sculpt, double hot-towel skin prep, and relaxing head-and-neck massage.'
  }
];

export const BARBER_STAFF: BarberStaff[] = [
  {
    id: 'bs1',
    name: 'Marcus V.',
    role: 'Master Barber & Founder',
    rating: 4.9,
    reviews: 142,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    bio: 'Over 15 years crafting scissor-over-comb classics. Specializes in structural hair architectural fits.'
  },
  {
    id: 'bs2',
    name: 'Sasha K.',
    role: 'Senior Barber',
    rating: 4.8,
    reviews: 98,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    bio: 'Precision beard sculpting specialist and razor shave artisan. Known for pristine detailing.'
  },
  {
    id: 'bs3',
    name: 'Chloe D.',
    role: 'Stylist & Color Artisan',
    rating: 4.95,
    reviews: 74,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    bio: 'Contemporary texture specialist. Fuses classical styles with avant-garde modern texturing.'
  }
];

export const GROCERY_PRODUCTS: Product[] = [
  {
    id: 'g1',
    name: 'Organic Rustic Sourdough Loaf',
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    rating: 4.9,
    unit: '600g loaf',
    category: 'Bakery',
    description: 'Wild yeast fermented for 36 hours. Open crumb structure, thick golden crust, and a delightfully tangy flavor.'
  },
  {
    id: 'g2',
    name: 'Cold-Pressed Valencia Orange Juice',
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=400',
    rating: 4.8,
    unit: '1 Litre bottle',
    category: 'Beverages',
    description: '100% organic Valencia oranges pressed at cold temperatures to retain enzymes and deep sweet citrus notes.'
  },
  {
    id: 'g3',
    name: 'Fresh California Sweet Strawberries',
    price: 5.49,
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=400',
    rating: 4.7,
    unit: '450g box',
    category: 'Produce',
    description: 'Handpicked on peak sugar index. Vibrant crimson, sweet interior core, and juicy texture.'
  },
  {
    id: 'g4',
    name: 'Artisan Smoked Hass Avocado Dip',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=400',
    rating: 4.9,
    unit: '250g jar',
    category: 'Deli',
    description: 'Hass avocados folded with fresh cold-pressed lime, sea salt, smoked paprika, cilantro, and micro-garlic sprouts.'
  },
  {
    id: 'g5',
    name: 'Pure Raw Clover Blossom Honey',
    price: 9.50,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=400',
    rating: 4.95,
    unit: '350g glass jar',
    category: 'Pantry',
    description: 'Unfiltered, unpasteurized honey harvested straight from wildflower hives. Rich, floral, and deeply golden.'
  },
  {
    id: 'g6',
    name: 'Extra Virgin Rosemary Olive Focaccia',
    price: 7.25,
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=400',
    rating: 4.85,
    unit: '450g slab',
    category: 'Bakery',
    description: 'Italian olive-crust flatbread drenched in cold-pressed extra virgin olive oil, fresh garden rosemary, and sea salt flakes.'
  }
];

export const HOTEL_ROOMS: HotelRoom[] = [
  {
    id: 'h1',
    name: 'Deluxe Garden Sanctuary Room',
    pricePerNight: 240,
    maxGuests: 2,
    size: '42 m²',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=500',
    description: 'Quiet sanctuary facing the private inner courtyard garden. Features sliding Shoji screens, a warm solid teak wood platform King bed, and an outdoor rain shower.',
    amenities: ['1 King Bed', 'Private Patio', 'Aesop Spa Amenities', 'Dyson Airwrap', 'Lavazza Espresso Machine', 'High-Speed Wi-Fi']
  },
  {
    id: 'h2',
    name: 'The Executive Horizon Suite',
    pricePerNight: 480,
    maxGuests: 3,
    size: '78 m²',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=500',
    description: 'Sweeping panoramic skyline views from floor-to-ceiling windows. Separate designer living room lounge, working marble fireplace, and exclusive access to the Heritage Horizon Club.',
    amenities: ['1 Premium King + Daybed', 'Marble Fireplace', 'Horizon Club Access', 'Complimentary Vintage Bar', '24/7 Butler Service', 'Bang & Olufsen Audio']
  },
  {
    id: 'h3',
    name: 'The OneForAll Presidential Penthouse',
    pricePerNight: 1250,
    maxGuests: 4,
    size: '185 m²',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=500',
    description: 'Our crown jewel occupying the entire south-wing rooftop. Expansive private terrace with temperature-controlled plunge pool, grand dining table, full-service kitchen, and a curated vinyl collection.',
    amenities: ['2 Grand Master Suites', 'Rooftop Plunge Pool', 'Curated Vinyl Setup', 'Private Chef Optional', 'Chauffeur Service', 'Smart Wellness Gym']
  }
];

export const MEDICO_PRODUCTS: Product[] = [
  {
    id: 'm1',
    name: 'Clinical Grade Pure Hydration Electrolytes',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1616671285424-b384d23a7315?auto=format&fit=crop&q=80&w=400',
    rating: 4.8,
    unit: '30 single-serve packets',
    category: 'Hydration',
    description: 'Medical grade hydration formula formulated with precise ratios of sodium, glucose, and potassium for optimal cellular reabsorption.'
  },
  {
    id: 'm2',
    name: 'Organic KSM-66 Ashwagandha Adaptogen',
    price: 24.50,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400',
    rating: 4.9,
    unit: '60 vegan capsules',
    category: 'Vitamins & Stress',
    description: 'Highly bioavailable organic Ashwagandha extract. Supports healthy cortisol levels, reduces oxidative stress, and elevates mental clarity.'
  },
  {
    id: 'm3',
    name: 'Premium Daily Multi-Vitamin Bio-Complex',
    price: 29.00,
    image: 'https://images.unsplash.com/photo-1626754224028-22911d5baa31?auto=format&fit=crop&q=80&w=400',
    rating: 4.75,
    unit: '90 tablets',
    category: 'Vitamins & Stress',
    description: 'A comprehensive blend of 26 wholefood vitamins and chelated minerals to support immune defense, muscle repair, and daily vitality.'
  },
  {
    id: 'm4',
    name: 'Eucalyptus & Mint Essential Relief Balm',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=400',
    rating: 4.85,
    unit: '50g container',
    category: 'Wellness',
    description: 'Cooling, aromatic therapy infused with natural eucalyptus, peppermint crystals, and pine bark oil. Relieves chest pressure and relaxes breathing.'
  }
];

export const LOYALTY_OFFERS: LoyaltyOffer[] = [
  {
    id: 'lo1',
    title: 'Free Lounge Espresso or Tea',
    description: 'Redeem a complimentary cup of artisan pour-over espresso, single-origin cold brew, or ceremonial matcha at any OneForAll welcome lounge.',
    pointsCost: 150,
    category: 'hotel'
  },
  {
    id: 'lo2',
    title: '15% Off Your Next Grocery Basket',
    description: 'Unlock 15% discount on any grocery order. Can be combined with other ongoing promotions.',
    pointsCost: 350,
    category: 'grocery'
  },
  {
    id: 'lo3',
    title: 'Premium Hot Towel Upgrade',
    description: 'Upgrade any booked Barber haircut service to include the dual-stage pre-lather hot razor detailing and cold stone facial finish.',
    pointsCost: 450,
    category: 'barber'
  },
  {
    id: 'lo4',
    title: 'Complimentary Late Checkout (3:00 PM)',
    description: 'Extend your stay. Receive a guaranteed late checkout of 3:00 PM on your next hotel reservation to relax at the spa.',
    pointsCost: 750,
    category: 'hotel'
  },
  {
    id: 'lo5',
    title: 'Complimentary Room Suite Upgrade',
    description: 'Swap your deluxe room for a spacious high-level suite. Subject to availability upon check-in.',
    pointsCost: 1200,
    category: 'hotel'
  }
];
