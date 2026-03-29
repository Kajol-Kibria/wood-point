export type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  priceValue: number;
  image?: string;
  img: string;
  rating: number;
  reviews?: number;
  tag?: string | null;
  description?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'The Dhaka Royal Sofa',
    category: 'Living Room',
    price: '৳ ৮৫,০০০',
    priceValue: 85000,
    img: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviews: 124,
    tag: 'Best Seller',
    description: "Experience the ultimate in comfort and luxury with The Dhaka Royal Sofa. Handcrafted with premium wood and upholstered in exquisite fabric, this sofa brings a royal touch to your living room. Perfect for long conversations or a relaxing evening."
  },
  {
    id: 2,
    name: 'Sylhet Solid Teak Bed',
    category: 'Bedroom',
    price: '৳ ৯৫,০০০',
    priceValue: 95000,
    img: '/images/product2.jpg',
    rating: 5.0,
    reviews: 89,
    tag: 'Premium',
    description: "Crafted from authentic Sylhet Teak wood, this bed is a masterpiece of durability and natural beauty. The solid wood construction ensures it will last for generations, while the elegant finish complements any bedroom decor."
  },
  {
    id: 3,
    name: 'Modernist Dining Table',
    category: 'Dining',
    price: '৳ ৫৫,০০০',
    priceValue: 55000,
    img: '/images/product3.jpg',
    rating: 4.8,
    reviews: 56,
    tag: 'New Arrival',
    description: "A perfect blend of modern design and functional elegance. This dining table is designed for families who appreciate contemporary style without compromising on quality. Seats up to 6 people comfortably."
  },
  {
    id: 4,
    name: 'Minimalist TV Console',
    category: 'Living Room',
    price: '৳ ৩২,০০০',
    priceValue: 32000,
    img: '/images/product4.jpg',
    rating: 4.7,
    reviews: 42,
    tag: null,
    description: "Keep your entertainment space clean and organized with our Minimalist TV Console. Featuring sleek lines and ample storage for your media devices, it's the perfect addition to any modern living room."
  },
  {
    id: 5,
    name: 'Executive Office Desk',
    category: 'Workspace',
    price: '৳ ৪৮,০০০',
    priceValue: 48000,
    img: '/images/product5.jpg',
    rating: 4.9,
    reviews: 78,
    tag: 'Best Seller',
    description: "Elevate your productivity with the Executive Office Desk. Designed for comfort and efficiency, this desk provides a spacious surface and a professional aesthetic that inspires focus and creativity."
  },
  {
    id: 6,
    name: 'Classic Wardrobe',
    category: 'Bedroom',
    price: '৳ ৬২,০০০',
    priceValue: 62000,
    img: '/images/product6.jpg',
    rating: 4.8,
    reviews: 65,
    tag: null,
    description: "A timeless storage solution for your bedroom. The Classic Wardrobe offers generous space for all your attire, with high-quality hinges and a beautiful wood grain finish that adds character to your room."
  },
  {
    id: 7,
    name: 'L-Shaped Sectional Sofa',
    category: 'Living Room',
    price: '৳ ১,২০,০০০',
    priceValue: 120000,
    img: '/images/product7.jpg',
    rating: 4.9,
    reviews: 45,
    tag: 'Trending',
    description: "Maximum comfort for the whole family. This spacious L-shaped sectional is upholstered in premium spill-resistant fabric and features a solid mahogany internal frame."
  },
  {
    id: 8,
    name: 'Scandinavian Coffee Table',
    category: 'Living Room',
    price: '৳ ১৮,০০০',
    priceValue: 18000,
    img: '/images/product8.jpg',
    rating: 4.6,
    reviews: 32,
    tag: null,
    description: "Elegant minimalism for your living space. Handcrafted from light oak with a durable tempered glass top."
  },
  {
    id: 9,
    name: 'Velvet Accent Chair',
    category: 'Living Room',
    price: '৳ ২৫,৫০০',
    priceValue: 25500,
    img: '/images/product9.jpg',
    rating: 4.8,
    reviews: 28,
    tag: 'New',
    description: "A statement piece for any room. This accent chair features deep-tufted velvet upholstery and gold-finished legs."
  },
  {
    id: 10,
    name: 'Grand Dining Set (8 Seats)',
    category: 'Dining',
    price: '৳ ১,৪৫,০০০',
    priceValue: 145000,
    img: '/images/product10.jpg',
    rating: 5.0,
    reviews: 15,
    tag: 'Exclusive',
    description: "Host magnificent dinners with this handcrafted 8-seater dining set made from premium Sheesham wood."
  },
  {
    id: 11,
    name: 'Ergonomic Task Chair',
    category: 'Workspace',
    price: '৳ ১৫,০০০',
    priceValue: 15000,
    img: '/images/product11.jpg',
    rating: 4.7,
    reviews: 92,
    tag: 'Best Seller',
    description: "Premium ergonomic support for long work hours. Features adjustable lumbar support, height, and armrests."
  },
  {
    id: 12,
    name: 'Industrial Bookshelf',
    category: 'Workspace',
    price: '৳ ২২,০০০',
    priceValue: 22000,
    img: '/images/product12.jpg',
    rating: 4.8,
    reviews: 41,
    tag: null,
    description: "A blend of rustic wood and cold steel. Perfect for organizing your home library or displaying decor."
  },
  {
    id: 13,
    name: 'Queen Size Fabric Bed',
    category: 'Bedroom',
    price: '৳ ৭৮,০০০',
    priceValue: 78000,
    img: '/images/product13.jpg',
    rating: 4.8,
    reviews: 53,
    tag: 'Trending',
    description: "Plush comfort for a restful night's sleep. This bed features a fully upholstered headboard and base in premium linen."
  },
  {
    id: 14,
    name: 'Modern Vanity Mirror',
    category: 'Bedroom',
    price: '৳ ১২,৫০০',
    priceValue: 12500,
    img: '/images/product14.jpg',
    rating: 4.9,
    reviews: 24,
    tag: null,
    description: "Elegant circular vanity mirror with built-in LED lighting and walnut wood trim."
  },
  {
    id: 15,
    name: 'Teak Outdoor Lounge',
    category: 'Outdoor',
    price: '৳ ৪২,০০০',
    priceValue: 42000,
    img: '/images/product15.jpg',
    rating: 4.7,
    reviews: 18,
    tag: 'Summer Special',
    description: "Weather-resistant teak wood lounge chair with comfortable all-weather cushions."
  },
  {
    id: 16,
    name: 'Minimalist Nightstand',
    category: 'Bedroom',
    price: '৳ ৮,৫০০',
    priceValue: 85000,
    img: '/images/product16.jpg',
    rating: 4.6,
    reviews: 67,
    tag: null,
    description: "Sleek and functional nightstand with a smooth-glide drawer and open bottom shelf."
  },
  {
    id: 17,
    name: 'Marble Top Side Table',
    category: 'Living Room',
    price: '৳ ১৫,৫০০',
    priceValue: 15500,
    img: '/images/product17.jpg',
    rating: 4.8,
    reviews: 31,
    tag: null,
    description: "Luxe side table featuring a genuine white Carrara marble top and mahogany base."
  },
  {
    id: 18,
    name: 'Compact Work Desk',
    category: 'Workspace',
    price: '৳ ১২,০০০',
    priceValue: 12000,
    img: '/images/product18.jpg',
    rating: 4.5,
    reviews: 48,
    tag: 'Budget Friendly',
    description: "Ideal for small apartments. This compact desk offers enough space for any laptop and essentials."
  },
  {
    id: 19,
    name: 'Oriental Area Rug',
    category: 'Decor',
    price: '৳ ১৮,৫০০',
    priceValue: 18500,
    img: '/images/product19.jpg',
    rating: 4.9,
    reviews: 36,
    tag: 'Imported',
    description: "Hand-woven wool rug with intricate traditional patterns. Adds warmth and character to any floor."
  },
];
