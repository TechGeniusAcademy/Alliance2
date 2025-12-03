// ==========================================
// ALLIANCE - Type Definitions
// ==========================================

// ---------- User & Auth ----------
export type UserRole = 'client' | 'master' | 'admin' | 'secret_shopper';

export interface User {
  id: string;
  email: string;
  phone?: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  avatar?: string;
  isVerified: boolean;
  createdAt: string;
}

export interface Master extends User {
  role: 'master';
  specializations: string[];
  experience: number; // years
  city: string;
  address?: string;
  regions: string[];
  rating: number;
  reviewsCount: number;
  ordersCount: number;
  description: string;
  materials: string[];
  styles: string[];
  priceFrom: number;
  responseTime: string;
  isOnline: boolean;
  portfolio: PortfolioItem[];
  documents: Document[];
  tariff: 'start' | 'pro' | 'business';
}

export interface Customer extends User {
  role: 'client';
  city: string;
  ordersCount: number;
}

export interface SecretShopper extends User {
  role: 'secret_shopper';
  assignedRegions: string[];
  completedChecks: number;
  rating: number;
}

// ---------- Categories ----------
export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  mastersCount: number;
  subcategories?: Subcategory[];
  image?: string;
}

export interface Subcategory {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
}

// ---------- Orders ----------
export interface Order {
  id: string;
  title: string;
  description: string;
  category: Category;
  subcategory?: Subcategory;
  budgetFrom: number;
  budgetTo: number;
  city: string;
  address?: string;
  deadline: string;
  status: OrderStatus;
  customerId: string;
  customer?: Customer;
  images: string[];
  responsesCount: number;
  views: number;
  isUrgent: boolean;
  createdAt: string;
  requirements?: OrderRequirements;
}

export type OrderStatus = 
  | 'active' 
  | 'in_progress' 
  | 'negotiation' 
  | 'completed' 
  | 'cancelled' 
  | 'dispute';

export interface OrderRequirements {
  furnitureType?: string;
  dimensions?: string;
  material?: string;
  style?: string;
  color?: string;
  additionalInfo?: string;
}

export interface OrderResponse {
  id: string;
  orderId: string;
  masterId: string;
  master?: Master;
  price: number;
  deadline: string;
  message: string;
  portfolioItems: string[];
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

// ---------- Projects / Portfolio ----------
export interface Project {
  id: string;
  title: string;
  description: string;
  category: Category;
  images: string[];
  masterId: string;
  master?: Master;
  city: string;
  price: number;
  duration: number; // days
  year: number;
  materials?: string[];
  dimensions?: string;
  likes: number;
  views: number;
  createdAt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: string;
  images: string[];
  price: number;
  duration: number;
  year: number;
  materials: string[];
  views: number;
  createdAt: string;
}

// ---------- Reviews ----------
export interface Review {
  id: string;
  orderId: string;
  order?: Order;
  customerId: string;
  customer?: Customer;
  masterId: string;
  master?: Master;
  rating: number;
  text: string;
  images?: string[];
  reply?: string;
  replyDate?: string;
  createdAt: string;
}

// ---------- Blog ----------
export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: ArticleCategory;
  author: string;
  readTime: number;
  views: number;
  tags: string[];
  createdAt: string;
}

export type ArticleCategory = 
  | 'trends' 
  | 'tips_masters' 
  | 'tips_customers' 
  | 'materials' 
  | 'interviews' 
  | 'cases';

// ---------- FAQ ----------
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: FAQCategory;
}

export type FAQCategory = 
  | 'general' 
  | 'customers' 
  | 'masters' 
  | 'payment' 
  | 'security' 
  | 'technical';

// ---------- Messages ----------
export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  orderId?: string;
  text: string;
  attachments?: string[];
  isRead: boolean;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  participants: (Master | Customer)[];
  orderId?: string;
  order?: Order;
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
}

// ---------- Transactions ----------
export interface Transaction {
  id: string;
  userId: string;
  type: 'income' | 'withdrawal' | 'commission' | 'refund';
  amount: number;
  orderId?: string;
  status: 'pending' | 'completed' | 'failed';
  description: string;
  createdAt: string;
}

// ---------- Documents ----------
export interface Document {
  id: string;
  type: 'id_card' | 'business_license' | 'certificate' | 'other';
  name: string;
  url: string;
  status: 'pending' | 'verified' | 'rejected';
  uploadedAt: string;
}

// ---------- Statistics ----------
export interface MasterStats {
  profileViews: number;
  profileViewsChange: number;
  responsesCount: number;
  pendingResponses: number;
  activeOrders: number;
  completingOrders: number;
  monthlyIncome: number;
  monthlyIncomeChange: number;
}

// ---------- Pricing ----------
export interface PricingPlan {
  id: string;
  name: 'start' | 'pro' | 'business';
  price: number;
  features: PricingFeature[];
  commission: number;
  responsesLimit: number | null;
  portfolioLimit: number | null;
  isPopular?: boolean;
}

export interface PricingFeature {
  text: string;
  included: boolean;
}

// ---------- Filters ----------
export interface MasterFilters {
  category?: string;
  subcategory?: string;
  city?: string;
  minRating?: number;
  minExperience?: number;
  maxExperience?: number;
  priceFrom?: number;
  priceTo?: number;
  isVerified?: boolean;
  hasReviews?: boolean;
  isOnline?: boolean;
  sortBy?: 'rating' | 'orders' | 'reviews' | 'date' | 'price_asc' | 'price_desc';
}

export interface OrderFilters {
  category?: string;
  city?: string;
  budgetFrom?: number;
  budgetTo?: number;
  urgency?: 'any' | 'urgent' | 'week' | 'month';
  datePosted?: 'today' | '3days' | 'week' | 'month';
  hasResponses?: boolean;
  sortBy?: 'date' | 'budget_asc' | 'budget_desc' | 'responses';
}

export interface ProjectFilters {
  category?: string;
  city?: string;
  budgetFrom?: number;
  budgetTo?: number;
  style?: string;
  sortBy?: 'date' | 'popular' | 'budget';
}

// ---------- Common ----------
export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  pagination?: Pagination;
  success: boolean;
  message?: string;
}

// ---------- Form Types ----------
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface OrderFormData {
  title: string;
  description: string;
  categoryId: string;
  subcategoryId?: string;
  budgetFrom: number;
  budgetTo: number;
  city: string;
  deadline: string;
  images: File[];
  requirements?: OrderRequirements;
}

export interface ResponseFormData {
  price: number;
  deadline: string;
  message: string;
  portfolioItems: string[];
}

// ---------- Language ----------
export type Language = 'kk' | 'ru' | 'en';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
}
