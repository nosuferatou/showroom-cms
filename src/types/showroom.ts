export type VehicleCategory = "car" | "motorcycle";

export interface VehicleSpecs {
  power: string;
  engine: string;
  transmission: string;
  mileage: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: VehicleCategory;
  year: number;
  price: number;
  specs: VehicleSpecs;
  imageUrl: string;
  isFeatured: boolean;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  coverImage: string;
}

export interface ContactPayload {
  name: string;
  phone: string;
  message: string;
}
