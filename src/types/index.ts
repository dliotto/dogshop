export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  tags: string[];
  sizes: string[];
  colors: ColorOption[];
  rating: number;
  reviews: number;
  description: string;
  details: string[];
  care: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isSale?: boolean;
  stock: number;
  sku: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: ColorOption;
}

export interface WishlistItem {
  productId: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  petName?: string;
  petBreed?: string;
  verified: boolean;
}
