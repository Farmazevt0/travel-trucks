export interface Review {
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
}

export interface Camper {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  adults: number;
  children: number;
  description: string;
  gallery: { thumb: string; original: string }[];
  reviews: Review[];
  // Характеристики для Features
  transmission: string;
  engine: string;
  AC: boolean;
  bathroom: boolean;
  kitchen: boolean;
  TV: boolean;
  radio: boolean;
  refrigerator: boolean;
  microwave: boolean;
  gas: boolean;
  water: boolean;
  // Детали
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
}

export interface FilterState {
  location: string;
  form: string; // Тип кузова (один вариант)
  features: string[]; // Удобства (несколько вариантов)
}