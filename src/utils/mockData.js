// Mock saree data for the e-commerce store
const PLACEHOLDER_IMAGE = "/download.jpeg";

export const sarees = [
  {
    id: 1,
    name: "Royal Banarasi Silk Saree",
    description: "Exquisite maroon Banarasi silk saree with intricate golden zari work, perfect for weddings and special occasions.",
    price: 8999,
    originalPrice: 12999,
    fabric: "Silk",
    occasion: "Wedding",
    color: "Maroon",
    stock: 15,
    images: [PLACEHOLDER_IMAGE],
    category: "Traditional",
    trending: true,
    featured: true,
    ratings: 4.8,
    reviews: 124,
    careInstructions: "Dry clean only. Store in a cool, dry place.",
    blouseIncluded: true
  },
  {
    id: 2,
    name: "Elegant Cotton Saree",
    description: "Soft and comfortable beige cotton saree with traditional block prints, ideal for daily wear and office.",
    price: 2499,
    originalPrice: 3499,
    fabric: "Cotton",
    occasion: "Casual",
    color: "Beige",
    stock: 25,
    images: [PLACEHOLDER_IMAGE],
    category: "Casual",
    trending: false,
    featured: true,
    ratings: 4.5,
    reviews: 89,
    careInstructions: "Machine wash with mild detergent. Air dry.",
    blouseIncluded: true
  },
  {
    id: 3,
    name: "Georgette Party Wear Saree",
    description: "Stunning pastel pink georgette saree with delicate embroidery and sequin work for parties and celebrations.",
    price: 4999,
    originalPrice: 6999,
    fabric: "Georgette",
    occasion: "Party",
    color: "Pink",
    stock: 12,
    images: [PLACEHOLDER_IMAGE],
    category: "Party Wear",
    trending: true,
    featured: false,
    ratings: 4.6,
    reviews: 67,
    careInstructions: "Dry clean recommended. Handle with care.",
    blouseIncluded: true
  },
  {
    id: 4,
    name: "Designer Lehenga Saree",
    description: "Contemporary gold and maroon designer lehenga saree with modern cuts and traditional embellishments.",
    price: 15999,
    originalPrice: 22999,
    fabric: "Silk",
    occasion: "Wedding",
    color: "Gold",
    stock: 8,
    images: [PLACEHOLDER_IMAGE],
    category: "Designer",
    trending: true,
    featured: true,
    ratings: 4.9,
    reviews: 45,
    careInstructions: "Professional dry cleaning only. Store flat.",
    blouseIncluded: true
  },
  {
    id: 5,
    name: "Handloom Cotton Saree",
    description: "Authentic handwoven cotton saree in natural beige with traditional motifs, supporting local artisans.",
    price: 1899,
    originalPrice: 2499,
    fabric: "Cotton",
    occasion: "Casual",
    color: "Beige",
    stock: 30,
    images: [PLACEHOLDER_IMAGE],
    category: "Handloom",
    trending: false,
    featured: false,
    ratings: 4.4,
    reviews: 156,
    careInstructions: "Gentle machine wash. Do not bleach.",
    blouseIncluded: false
  },
  {
    id: 6,
    name: "Festive Silk Saree",
    description: "Vibrant maroon silk saree with golden border and traditional paisley motifs for festivals.",
    price: 6999,
    originalPrice: 9999,
    fabric: "Silk",
    occasion: "Festival",
    color: "Maroon",
    stock: 18,
    images: [PLACEHOLDER_IMAGE],
    category: "Traditional",
    trending: true,
    featured: true,
    ratings: 4.7,
    reviews: 98,
    careInstructions: "Dry clean only. Iron on low heat.",
    blouseIncluded: true
  },
  {
    id: 7,
    name: "Modern Chiffon Saree",
    description: "Light and airy pink chiffon saree with contemporary prints, perfect for modern occasions.",
    price: 3499,
    originalPrice: 4999,
    fabric: "Chiffon",
    occasion: "Party",
    color: "Pink",
    stock: 22,
    images: [PLACEHOLDER_IMAGE],
    category: "Modern",
    trending: false,
    featured: false,
    ratings: 4.3,
    reviews: 73,
    careInstructions: "Hand wash with care. Do not wring.",
    blouseIncluded: true
  },
  {
    id: 8,
    name: "Bridal Silk Saree",
    description: "Luxurious gold and maroon bridal silk saree with heavy zari work and stone embellishments.",
    price: 25999,
    originalPrice: 35999,
    fabric: "Silk",
    occasion: "Wedding",
    color: "Gold",
    stock: 5,
    images: [PLACEHOLDER_IMAGE],
    category: "Bridal",
    trending: true,
    featured: true,
    ratings: 5.0,
    reviews: 23,
    careInstructions: "Professional cleaning required. Handle with extreme care.",
    blouseIncluded: true
  }
];

// Mock user orders
export const mockOrders = [
  {
    id: "ORD001",
    date: "2024-01-15",
    status: "Delivered",
    total: 8999,
    items: [
      {
        id: 1,
        name: "Royal Banarasi Silk Saree",
        price: 8999,
        quantity: 1,
        image: PLACEHOLDER_IMAGE
      }
    ],
    shippingAddress: {
      name: "Priya Sharma",
      phone: "+91 9876543210",
      address: "123 MG Road, Bangalore, Karnataka 560001"
    }
  },
  {
    id: "ORD002",
    date: "2024-01-20",
    status: "Processing",
    total: 7498,
    items: [
      {
        id: 2,
        name: "Elegant Cotton Saree",
        price: 2499,
        quantity: 1,
        image: PLACEHOLDER_IMAGE
      },
      {
        id: 3,
        name: "Georgette Party Wear Saree",
        price: 4999,
        quantity: 1,
        image: PLACEHOLDER_IMAGE
      }
    ],
    shippingAddress: {
      name: "Priya Sharma",
      phone: "+91 9876543210",
      address: "123 MG Road, Bangalore, Karnataka 560001"
    }
  }
];

// Mock users for authentication
export const mockUsers = [
  {
    id: 1,
    email: "admin@sareestore.com",
    password: "admin123",
    name: "Admin User",
    role: "admin"
  },
  {
    id: 2,
    email: "user@example.com",
    password: "user123",
    name: "Priya Sharma",
    role: "user",
    phone: "+91 9876543210",
    address: "123 MG Road, Bangalore, Karnataka 560001"
  }
];

// Filter options
export const filterOptions = {
  fabrics: ["Silk", "Cotton", "Georgette", "Chiffon"],
  occasions: ["Wedding", "Party", "Casual", "Festival"],
  colors: ["Maroon", "Gold", "Beige", "Pink"],
  categories: ["Traditional", "Modern", "Designer", "Bridal", "Handloom", "Party Wear", "Casual"],
  priceRanges: [
    { label: "Under ₹2,000", min: 0, max: 2000 },
    { label: "₹2,000 - ₹5,000", min: 2000, max: 5000 },
    { label: "₹5,000 - ₹10,000", min: 5000, max: 10000 },
    { label: "₹10,000 - ₹20,000", min: 10000, max: 20000 },
    { label: "Above ₹20,000", min: 20000, max: Infinity }
  ]
};

// Homepage banners
const BANNER_IMAGE = "/download.jpeg";

export const banners = [
  {
    id: 1,
    title: "Wedding Collection",
    subtitle: "Exquisite Bridal Sarees",
    description: "Discover our stunning collection of wedding sarees",
    image: BANNER_IMAGE,
    cta: "Shop Now",
    link: "/products?occasion=Wedding"
  },
  {
    id: 2,
    title: "Festive Specials",
    subtitle: "Traditional Silk Sarees",
    description: "Celebrate in style with our festive collection",
    image: BANNER_IMAGE,
    cta: "Explore",
    link: "/products?occasion=Festival"
  },
  {
    id: 3,
    title: "Everyday Elegance",
    subtitle: "Comfortable Cotton Sarees",
    description: "Grace and comfort for daily wear",
    image: BANNER_IMAGE,
    cta: "Browse",
    link: "/products?fabric=Cotton"
  }
];
