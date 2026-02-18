export interface Property {
  id: string;
  title: string;
  location: string;
  images: string[];
  price: number;
  rating: number;
  reviewCount: number;
  propertyType: string;
  guests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  amenities: string[];
  hostName: string;
  hostImage: string;
  hostJoinedDate: string;
  description: string;
  isSuperhost: boolean;
}

export interface FilterState {
  dates: { from: Date | undefined; to: Date | undefined };
  guests: number;
  priceRange: [number, number];
  propertyTypes: string[];
}
