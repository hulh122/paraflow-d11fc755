// Common types for the hotel booking application

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Destination {
  id: string;
  name: string;
  propertiesCount: number;
  image: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  priceUnit: string;
  image: string;
  starRating: number;
}

export interface SearchParams {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: string;
}