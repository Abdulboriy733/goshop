export interface ProductVariant {
  size: 'S' | 'M' | 'L' | 'XL';
  color: string;
  stock: number;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: 'men' | 'women' | 'shoes';
  variants: ProductVariant[];
  featured: boolean;
  createdAt?: string;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    _id: "prod_1",
    name: "Minimalist Cashmere Wool Coat",
    description: "Tailored luxury Italian cashmere coat featuring dropped shoulders, wide notched lapels, and subtle horn button fastening. A timeless outerwear piece designed for the modern metropolitan aesthetic.",
    price: 349,
    images: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1000&q=80"
    ],
    category: "men",
    featured: true,
    variants: [
      { size: "S", color: "Camel", stock: 5 },
      { size: "M", color: "Camel", stock: 8 },
      { size: "L", color: "Camel", stock: 3 },
      { size: "XL", color: "Camel", stock: 2 },
      { size: "M", color: "Charcoal", stock: 6 },
      { size: "L", color: "Charcoal", stock: 4 }
    ]
  },
  {
    _id: "prod_2",
    name: "Structured Merino Turtleneck",
    description: "Ultra-soft fine gauge Merino wool turtleneck sweater. Features rib-knit cuffs and hem with a relaxed, sophisticated silhouette that pairs effortlessly with tailored trousers.",
    price: 145,
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80"
    ],
    category: "women",
    featured: true,
    variants: [
      { size: "S", color: "Off-White", stock: 10 },
      { size: "M", color: "Off-White", stock: 12 },
      { size: "L", color: "Off-White", stock: 5 },
      { size: "S", color: "Sage Green", stock: 4 },
      { size: "M", color: "Sage Green", stock: 7 },
      { size: "L", color: "Sage Green", stock: 2 }
    ]
  },
  {
    _id: "prod_3",
    name: "Oversized Silk Crepe Blouse",
    description: "Fluid mulberry silk crepe blouse with mother-of-pearl buttons, exaggerated collar, and voluminous sleeves. Crafted for a drape that flatters and moves beautifully.",
    price: 180,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80"
    ],
    category: "women",
    featured: false,
    variants: [
      { size: "S", color: "Ecru", stock: 6 },
      { size: "M", color: "Ecru", stock: 8 },
      { size: "L", color: "Ecru", stock: 4 },
      { size: "XL", color: "Ecru", stock: 1 }
    ]
  },
  {
    _id: "prod_4",
    name: "Premium Leather Chelsea Boots",
    description: "Sleek full-grain calfskin leather Chelsea boots with elasticated side panels, pull tabs, and a stacked leather sole with rubber grip inserts for supreme durability.",
    price: 260,
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=1000&q=80"
    ],
    category: "shoes",
    featured: true,
    variants: [
      { size: "M", color: "Espresso Brown", stock: 5 },
      { size: "L", color: "Espresso Brown", stock: 7 },
      { size: "XL", color: "Espresso Brown", stock: 3 },
      { size: "M", color: "Onyx Black", stock: 8 },
      { size: "L", color: "Onyx Black", stock: 10 }
    ]
  },
  {
    _id: "prod_5",
    name: "Pleated Wide-Leg Wool Trousers",
    description: "High-waisted double-pleat trousers cut from breathable Italian virgin wool. Features subtle belt loops, side seam pockets, and a fluid, wide-leg drape.",
    price: 195,
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551488828-651560c5006b?auto=format&fit=crop&w=1000&q=80"
    ],
    category: "women",
    featured: false,
    variants: [
      { size: "S", color: "Taupe", stock: 4 },
      { size: "M", color: "Taupe", stock: 9 },
      { size: "L", color: "Taupe", stock: 6 },
      { size: "M", color: "Olive Green", stock: 5 },
      { size: "L", color: "Olive Green", stock: 3 }
    ]
  },
  {
    _id: "prod_6",
    name: "Monochrome Artisan Knit Blazer",
    description: "Unstructured heavyweight knit blazer that combines the polish of a jacket with the comfort of a cardigan. Patch pockets and a clean button-less lapel complete the look.",
    price: 220,
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1000&q=80"
    ],
    category: "men",
    featured: false,
    variants: [
      { size: "S", color: "Forest Green", stock: 6 },
      { size: "M", color: "Forest Green", stock: 11 },
      { size: "L", color: "Forest Green", stock: 4 },
      { size: "XL", color: "Forest Green", stock: 2 }
    ]
  }
];
