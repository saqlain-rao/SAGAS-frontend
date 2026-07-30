import { create } from 'zustand';

interface Property {
  _id: string;
  title: string;
  price: number;
  city: string;
  area: string;
  type: string;
  purpose: string;
  images: string[];
  bedrooms: number;
  bathrooms: number;
  areaSize: number;
  areaUnit: string;
}

interface PropertyState {
  properties: Property[];
  featuredProperties: Property[];
  loading: boolean;
  setProperties: (properties: Property[]) => void;
  setFeaturedProperties: (properties: Property[]) => void;
  setLoading: (loading: boolean) => void;
}

export const usePropertyStore = create<PropertyState>((set) => ({
  properties: [],
  featuredProperties: [],
  loading: false,
  setProperties: (properties) => set({ properties }),
  setFeaturedProperties: (featuredProperties) => set({ featuredProperties }),
  setLoading: (loading) => set({ loading }),
}));