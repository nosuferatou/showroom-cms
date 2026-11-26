import type { Vehicle, NewsArticle } from "../types/showroom";

export const featuredVehicles: Vehicle[] = [
  {
    id: "veh-001",
    slug: "porsche-911-gt3-rs-2024",
    name: "Porsche 911 GT3 RS",
    brand: "Porsche",
    category: "car",
    year: 2024,
    price: 9850000000,
    specs: {
      power: "518 HP",
      engine: "4.0L Flat-6 NA",
      transmission: "7-Speed PDK",
      mileage: "1.200 km",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1600&q=80",
    isFeatured: true,
  },
  {
    id: "veh-002",
    slug: "ferrari-296-gtb-2023",
    name: "Ferrari 296 GTB",
    brand: "Ferrari",
    category: "car",
    year: 2023,
    price: 11500000000,
    specs: {
      power: "819 HP",
      engine: "3.0L V6 Twin-Turbo Hybrid",
      transmission: "8-Speed F1 DCT",
      mileage: "2.500 km",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1600&q=80",
    isFeatured: true,
  },
  {
    id: "veh-003",
    slug: "lamborghini-huracan-tecnica-2023",
    name: "Lamborghini Huracán Tecnica",
    brand: "Lamborghini",
    category: "car",
    year: 2023,
    price: 12800000000,
    specs: {
      power: "631 HP",
      engine: "5.2L V10 NA",
      transmission: "7-Speed LDF Dual-Clutch",
      mileage: "3.100 km",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1600&q=80",
    isFeatured: true,
  },
  {
    id: "veh-004",
    slug: "mercedes-amg-gt-black-series-2022",
    name: "Mercedes-AMG GT Black Series",
    brand: "Mercedes-Benz",
    category: "car",
    year: 2022,
    price: 14200000000,
    specs: {
      power: "720 HP",
      engine: "4.0L V8 Biturbo Flat-Plane",
      transmission: "AMG SPEEDSHIFT DCT 7G",
      mileage: "950 km",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80",
    isFeatured: true,
  },
  {
    id: "veh-005",
    slug: "bmw-m4-csl-2023",
    name: "BMW M4 CSL",
    brand: "BMW",
    category: "car",
    year: 2023,
    price: 4900000000,
    specs: {
      power: "543 HP",
      engine: "3.0L M TwinPower Turbo I6",
      transmission: "8-Speed M Steptronic",
      mileage: "4.200 km",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    isFeatured: false,
  },
  {
    id: "veh-006",
    slug: "mclaren-750s-2024",
    name: "McLaren 750S",
    brand: "McLaren",
    category: "car",
    year: 2024,
    price: 13500000000,
    specs: {
      power: "740 HP",
      engine: "4.0L Twin-Turbo V8",
      transmission: "7-Speed SSG",
      mileage: "800 km",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1600&q=80",
    isFeatured: true,
  },
  {
    id: "veh-007",
    slug: "ducati-panigale-v4-sp2-2024",
    name: "Ducati Panigale V4 SP2",
    brand: "Ducati",
    category: "motorcycle",
    year: 2024,
    price: 1850000000,
    specs: {
      power: "215.5 HP",
      engine: "1.103cc Desmosedici Stradale V4",
      transmission: "6-Speed DQS EVO 2",
      mileage: "500 km",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1600&q=80",
    isFeatured: true,
  },
  {
    id: "veh-008",
    slug: "bmw-m-1000-rr-2023",
    name: "BMW M 1000 RR",
    brand: "BMW Motorrad",
    category: "motorcycle",
    year: 2023,
    price: 1650000000,
    specs: {
      power: "205 HP",
      engine: "999cc Inline-4 ShiftCam",
      transmission: "6-Speed Claw-Shifted",
      mileage: "1.100 km",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1600&q=80",
    isFeatured: true,
  },
  {
    id: "veh-009",
    slug: "kawasaki-ninja-h2-carbon-2023",
    name: "Kawasaki Ninja H2 Carbon",
    brand: "Kawasaki",
    category: "motorcycle",
    year: 2023,
    price: 1450000000,
    specs: {
      power: "228 HP",
      engine: "998cc Supercharged Inline-4",
      transmission: "6-Speed Dog-Ring",
      mileage: "2.800 km",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=80",
    isFeatured: false,
  },
  {
    id: "veh-010",
    slug: "harley-davidson-cvo-road-glide-2024",
    name: "Harley-Davidson CVO Road Glide",
    brand: "Harley-Davidson",
    category: "motorcycle",
    year: 2024,
    price: 2100000000,
    specs: {
      power: "115 HP",
      engine: "1.977cc Milwaukee-Eight VVT 121",
      transmission: "6-Speed Cruise Drive",
      mileage: "1.500 km",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1600&q=80",
    isFeatured: false,
  },
];

export const latestNews: NewsArticle[] = [
  {
    id: "news-001",
    slug: "anatomy-of-aerodynamics-gt3-rs-downforce",
    title: "The Anatomy of Aerodynamics: How GT Cars Generate 860kg Downforce",
    excerpt:
      "An in-depth breakdown of active DRS wings, underbody aero diffusers, and carbon air management systems engineered for the modern circuit.",
    category: "Engineering",
    publishedAt: "2026-11-20",
    coverImage:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "news-002",
    slug: "hybrid-powertrains-vs-naturally-aspirated-supercars",
    title: "Hybrid Powertrains vs Naturally Aspirated: The Supercar Evolution",
    excerpt:
      "Examining the balance between instant electric torque fill and the raw acoustic crescendo of high-revving internal combustion engines.",
    category: "Motorsport",
    publishedAt: "2026-11-15",
    coverImage:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "news-003",
    slug: "supercharged-two-wheel-engineering-hyperbikes",
    title: "Supercharged Two-Wheel Engineering: The Era of Forced Induction",
    excerpt:
      "How centrifugal superchargers and aerospace-grade chassis materials redefine motorcycle acceleration and power-to-weight ratios.",
    category: "Technology",
    publishedAt: "2026-11-08",
    coverImage:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80",
  },
];
