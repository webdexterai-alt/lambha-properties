export interface Property {
  id: string;
  title: string;
  category: 'residential' | 'commercial' | 'industrial' | 'investment' | 'rental';
  price: number; // in INR (Lakhs or Crores)
  formattedPrice: string; // e.g., "₹85 Lakh" or "₹3.5 Crore"
  location: string; // e.g., "Sector 13, Hisar"
  bedrooms?: number;
  bathrooms?: number;
  area: string; // e.g., "150 Sq. Yards" or "2500 Sq. Ft."
  type: string; // e.g., "Luxury Villa", "Commercial Showroom", "Industrial Plot"
  image: string;
  isVerified: boolean;
  tag?: string; // e.g., "Best Seller", "High ROI", "Newly Listed"
  description: string;
  features: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  requirement: string;
  message: string;
  propertyTitle?: string;
  date: string;
  status: 'New' | 'Contacted' | 'Closed';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface SearchFilters {
  purpose: 'buy' | 'rent' | 'all';
  propertyType: string;
  location: string;
  budgetRange: string;
  areaRange: string;
  bedrooms: string;
}
