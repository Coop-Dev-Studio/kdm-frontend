export type StyleSlug = 'casual' | 'formal' | 'party' | 'gym';

export type ProductCategory =
  | 'tshirts'
  | 'shirts'
  | 'jeans'
  | 'shorts'
  | 'hoodies';

export type ColorId =
  | 'black'
  | 'white'
  | 'red'
  | 'blue'
  | 'green'
  | 'yellow'
  | 'orange'
  | 'pink'
  | 'purple'
  | 'beige';

export type SizeId =
  | 'xxs'
  | 'xs'
  | 's'
  | 'm'
  | 'l'
  | 'xl'
  | 'xxl'
  | '3xl'
  | '4xl';

export type SortId = 'popular' | 'price-asc' | 'price-desc';

export interface Style {
  slug: StyleSlug;
  name: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  previousPrice?: number;
  discountPercent?: number;
  style: StyleSlug;
  category: ProductCategory;
  colors: ColorId[];
  sizes: SizeId[];
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  description: string;
  arrival: boolean;
  top: boolean;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface CatalogFilters {
  categories: ProductCategory[];
  colors: ColorId[];
  sizes: SizeId[];
  styles: StyleSlug[];
  priceMin: number;
  priceMax: number;
}
