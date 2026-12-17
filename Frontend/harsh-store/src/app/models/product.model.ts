export interface Product {
  id: number;
  name: string;
  brands: Brand[];
}

export interface Brand {
  id: number;
  name: string;
  price: number;
  images: ProductImage[];
  sizes: ProductSize[];
}

export interface ProductImage {
  id: number;
  url: string;
}

export interface ProductSize {
  id: number;
  size: string;
  quantity: string;
}


export interface SearchProduct extends Product {
  subCategory: {
    id: number;
    name: string;
  };
}

export interface StoreProduct {
  id: number;
  name: string;
  category: string;
  subCategory: string;
  brandName: string;
  price?: number;
  imageUrl?: string;
  sizes: ProductSize[];
}