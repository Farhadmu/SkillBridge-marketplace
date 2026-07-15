export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface ServiceItem {
  _id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  deliveryTime: string;
  experienceLevel: string;
  skills: string[];
  image: string;
  images?: string[];
  portfolio?: string;
  rating: number;
  freelancerId: string | { _id: string; name: string; email: string };
  createdAt: string;
}

export interface PlatformStats {
  totalUsers: number;
  totalServices: number;
  totalReviews: number;
  totalMessages: number;
  averageRating: number;
  categoryBreakdown: { category: string; count: number }[];
}
