export enum UserRole {
  ADMIN = 'admin',
  CUSTOMER = 'customer',
  AGENT = 'agent',
  ARCHITECT = 'architect',
  CONTRACTOR = 'contractor',
  VENDOR = 'vendor',
  BUILDER = 'builder',
}

export enum PropertyType {
  RESIDENTIAL = 'residential',
  COMMERCIAL = 'commercial',
  PLOT = 'plot',
  FARM_HOUSE = 'farm_house',
  LUXURY_HOME = 'luxury_home',
}

export enum PropertySubType {
  HOUSE = 'house',
  FLAT = 'flat',
  APARTMENT = 'apartment',
  UPPER_PORTION = 'upper_portion',
  LOWER_PORTION = 'lower_portion',
  OFFICE = 'office',
  SHOP = 'shop',
  WAREHOUSE = 'warehouse',
  BUILDING = 'building',
  RESIDENTIAL_PLOT = 'residential_plot',
  COMMERCIAL_PLOT = 'commercial_plot',
  AGRICULTURAL_LAND = 'agricultural_land',
  FARM_HOUSE = 'farm_house',
}

export enum PropertyPurpose {
  BUY = 'buy',
  SELL = 'sell',
  RENT = 'rent',
}

export enum PropertyStatus {
  AVAILABLE = 'available',
  SOLD = 'sold',
  RENTED = 'rented',
  PENDING = 'pending',
}

export enum ApprovalStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  HIDDEN = 'hidden',
}

export enum ListingTier {
  STANDARD = 'standard',
  FEATURED = 'featured',
  PREMIUM = 'premium',
  URGENT = 'urgent',
}

export enum ListingState {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  PAUSED = 'paused',
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum PaymentMethod {
  STRIPE = 'stripe',
  JAZZCASH = 'jazzcash',
  EASYPAISA = 'easypaisa',
  BANK_TRANSFER = 'bank_transfer',
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export enum PlotUnit {
  MARLA = 'marla',
  KANAL = 'kanal',
  SQFT = 'sqft',
  SQYD = 'sqyd',
}

export enum ContractorCategory {
  ELECTRICIAN = 'electrician',
  PLUMBER = 'plumber',
  PAINTER = 'painter',
  CARPENTER = 'carpenter',
  TILE_EXPERT = 'tile_expert',
  CIVIL_ENGINEER = 'civil_engineer',
  ARCHITECT = 'architect',
  BUILDER = 'builder',
  INTERIOR_DESIGNER = 'interior_designer',
}

export enum MachineryCategory {
  CRANE = 'crane',
  EXCAVATOR = 'excavator',
  CONCRETE_MIXER = 'concrete_mixer',
  BULLDOZER = 'bulldozer',
  LOADER = 'loader',
  GENERATOR = 'generator',
  OTHER = 'other',
}

export enum ConstructionPackageType {
  GREY_STRUCTURE = 'grey_structure',
  TURNKEY = 'turnkey',
  LUXURY_HOME = 'luxury_home',
  COMMERCIAL = 'commercial',
}

export enum NotificationType {
  EMAIL = 'email',
  PUSH = 'push',
  SMS = 'sms',
}

export enum TicketStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in_progress',
  RESOLVED = 'resolved',
  CLOSED = 'closed',
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  isVerified: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IAgency {
  _id: string;
  name: string;
  logo?: string;
  description?: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  isVerified: boolean;
  agentCount?: number;
  listingsCount?: number;
}

export interface IProperty {
  _id: string;
  title: string;
  slug: string;
  description: string;
  type: PropertyType;
  subType?: PropertySubType;
  purpose: PropertyPurpose;
  status: PropertyStatus;
  approvalStatus?: ApprovalStatus;
  listingTier?: ListingTier;
  listingState?: ListingState;
  price: number;
  city: string;
  area: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  areaSize: number;
  areaUnit: string;
  images: string[];
  videos?: string[];
  documents?: { name: string; url: string }[];
  virtualTour?: string;
  amenities: string[];
  nearbyLocations?: { name: string; distance: string }[];
  isFeatured: boolean;
  isVerified: boolean;
  agent?: IUser;
  owner?: IUser;
  agency?: IAgency;
  location?: { lat: number; lng: number };
  views?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface IMachinery {
  _id: string;
  title: string;
  category: MachineryCategory;
  description: string;
  dailyRate: number;
  city: string;
  images: string[];
  isAvailable: boolean;
  vendorName: string;
  contactPhone: string;
}

export interface IHouseMapPlan {
  _id: string;
  title: string;
  category: string;
  plotSize: number;
  plotUnit: PlotUnit;
  dimensions: string;
  floors: number;
  bedrooms: number;
  bathrooms: number;
  description: string;
  image2D: string;
  image3D?: string;
  price: number;
  features: string[];
}

export interface IVisitRequest {
  _id: string;
  property: IProperty;
  user: IUser;
  scheduledDate: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface ISystemSettings {
  siteName: string;
  contactEmail: string;
  contactPhone: string;
  currency: string;
  googleMapsApiKey?: string;
  enableStripe: boolean;
  enableJazzcash: boolean;
  enableEasypaisa: boolean;
  featuredPropertyFee: number;
  urgentListingFee: number;
  heroBannerTitle?: string;
  heroBannerSubtitle?: string;
}

export interface ICityArea {
  _id: string;
  city: string;
  areas: { name: string; societies?: string[] }[];
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface PaginatedQuery {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  order?: 'asc' | 'desc';
}

export * from './constants';
