export type PublishStatus = "draft" | "published";
export type ProductLifecycleStatus = "live" | "developing" | "coming_soon";
export type UserRole = "admin" | "editor" | "viewer";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  icon_name: string;
  benefits: string[];
  sort_order: number;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  content: string;
  category: string;
  product_status: ProductLifecycleStatus;
  image_url: string | null;
  features: string[];
  tech_stack: string[];
  used_by?: string[];
  external_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  status: PublishStatus;
  featured: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  content: string;
  category: string;
  image_url: string | null;
  technologies: string[];
  project_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  status: PublishStatus;
  featured: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PageRecord {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: Record<string, string>;
  seo_title: string | null;
  seo_description: string | null;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  cover_image_url: string | null;
  author_name: string;
  seo_title: string | null;
  seo_description: string | null;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service_interest: string;
  budget: string | null;
  message: string;
  is_read: boolean;
  is_replied: boolean;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: string;
  site_title: string;
  site_description: string;
  logo_url: string;
  logo_white_url: string;
  contact_email: string;
  contact_phone: string | null;
  contact_address: string | null;
  social_links: {
    github?: string;
    linkedin?: string;
    x?: string;
    instagram?: string;
  };
  footer_text: string;
  seo_defaults: {
    titleSuffix?: string;
    ogImage?: string;
  };
  theme_config: {
    accentColor?: string;
    enableAnimations?: boolean;
  };
  created_at: string;
  updated_at: string;
}
