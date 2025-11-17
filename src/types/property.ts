export interface Property {
  id: string;
  images: string[];
  location: string;
  distance?: string;
  isSuperhost: boolean;
  rating: number;
  reviewCount: number;
  dateRange: string;
  pricePerNight: number;
  title?: string;
}
