import { z } from "zod";

export const contactFormSchema = z.object({
  full_name: z.string().trim().min(2, "Ad Soyad en az 2 karakter olmalıdır.").max(120),
  email: z.string().trim().email("Geçerli bir e-posta adresi giriniz.").max(160).optional().or(z.literal("")),
  phone: z.string().trim().min(7, "Lütfen geçerli bir telefon numarası giriniz.").max(40),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  service_interest: z.string().trim().min(2, "Lütfen ilgilendiğiniz hizmeti seçiniz.").max(120),
  budget: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Mesajınız en az 10 karakter olmalıdır.").max(3000),
  website: z.string().max(0).optional(), // Honeypot spam protection
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Geçerli bir e-posta adresi giriniz."),
  password: z.string().min(6, "Şifre en az 6 karakter olmalıdır."),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const productSchema = z.object({
  name: z.string().trim().min(2, "Ürün adı gereklidir.").max(150),
  slug: z
    .string()
    .trim()
    .min(2, "Slug gereklidir.")
    .regex(/^[a-z0-9-]+$/, "Slug yalnızca küçük harf, rakam ve tire içerebilir."),
  short_description: z.string().trim().min(10, "Kısa açıklama gereklidir.").max(400),
  content: z.string().trim().default(""),
  category: z.string().trim().min(2, "Kategori gereklidir.").max(80),
  product_status: z.enum(["live", "developing", "coming_soon"]),
  image_url: z.string().trim().optional().nullable(),
  features: z.array(z.string().trim()).default([]),
  tech_stack: z.array(z.string().trim()).default([]),
  used_by: z.array(z.string().trim()).default([]),
  external_url: z.string().trim().optional().nullable(),
  seo_title: z.string().trim().max(160).optional().nullable(),
  seo_description: z.string().trim().max(320).optional().nullable(),
  status: z.enum(["draft", "published"]),
  featured: z.boolean().default(false),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Proje adı gereklidir.").max(150),
  slug: z
    .string()
    .trim()
    .min(2, "Slug gereklidir.")
    .regex(/^[a-z0-9-]+$/, "Slug yalnızca küçük harf, rakam ve tire içerebilir."),
  short_description: z.string().trim().min(10, "Kısa açıklama gereklidir.").max(400),
  content: z.string().trim().default(""),
  category: z.string().trim().min(2, "Kategori gereklidir.").max(80),
  image_url: z.string().trim().optional().nullable(),
  technologies: z.array(z.string().trim()).default([]),
  project_url: z.string().trim().optional().nullable(),
  seo_title: z.string().trim().max(160).optional().nullable(),
  seo_description: z.string().trim().max(320).optional().nullable(),
  status: z.enum(["draft", "published"]),
  featured: z.boolean().default(false),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2, "Hizmet başlığı gereklidir.").max(150),
  slug: z
    .string()
    .trim()
    .min(2, "Slug gereklidir.")
    .regex(/^[a-z0-9-]+$/, "Slug yalnızca küçük harf, rakam ve tire içerebilir."),
  description: z.string().trim().min(10, "Açıklama gereklidir.").max(500),
  content: z.string().trim().default(""),
  icon_name: z.string().trim().default("Code2"),
  benefits: z.array(z.string().trim()).default([]),
  sort_order: z.number().int().min(0).default(0),
  status: z.enum(["draft", "published"]),
});

export const blogPostSchema = z.object({
  title: z.string().trim().min(3, "Yazı başlığı gereklidir.").max(200),
  slug: z
    .string()
    .trim()
    .min(2, "Slug gereklidir.")
    .regex(/^[a-z0-9-]+$/, "Slug yalnızca küçük harf, rakam ve tire içerebilir."),
  excerpt: z.string().trim().min(10, "Özet gereklidir.").max(500),
  content: z.string().trim().min(20, "İçerik en az 20 karakter olmalıdır."),
  category: z.string().trim().min(2, "Kategori gereklidir.").max(80),
  tags: z.array(z.string().trim()).default([]),
  cover_image_url: z.string().trim().optional().nullable(),
  author_name: z.string().trim().default("STONE COUPER Ekibi"),
  seo_title: z.string().trim().max(160).optional().nullable(),
  seo_description: z.string().trim().max(320).optional().nullable(),
  status: z.enum(["draft", "published"]),
});

export const systemCredentialSchema = z.object({
  client_name: z.string().trim().min(1, "Müşteri adı gereklidir.").max(160),
  service_name: z.string().trim().min(1, "Platform adı gereklidir.").max(120),
  username: z.string().trim().min(1, "Kullanıcı adı / e-posta gereklidir.").max(240),
  password: z.string().trim().min(1, "Şifre gereklidir.").max(500),
  login_url: z.string().trim().max(500).optional().nullable(),
  notes: z.string().trim().max(2000).optional().nullable(),
});

export const contactMessagePatchSchema = z.object({
  is_read: z.boolean().optional(),
  is_replied: z.boolean().optional(),
  admin_notes: z.string().trim().max(2000).optional().nullable(),
});

export const siteSettingsSchema = z.object({
  site_title: z.string().trim().min(2).max(120),
  site_description: z.string().trim().min(10).max(400),
  logo_url: z.string().trim().min(1),
  logo_white_url: z.string().trim().min(1),
  contact_email: z.string().trim().email(),
  contact_phone: z.string().trim().optional().nullable(),
  contact_address: z.string().trim().optional().nullable(),
  footer_text: z.string().trim().min(5).max(500),
  social_links: z.object({
    github: z.string().trim().optional(),
    linkedin: z.string().trim().optional(),
    x: z.string().trim().optional(),
    instagram: z.string().trim().optional(),
  }),
});
