import { z } from 'zod';

const url = z.string().url();
export const BusinessSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), businessName: z.string().min(1),
  category: z.string(), city: z.string(), country: z.string(), locale: z.enum(['pt','es','en','it','fr','de','nl','pl']),
  niche: z.enum(['health','beauty','food','services']), primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  heroImage: url, logo: url.optional(), title: z.string(), description: z.string(), headline: z.string(), intro: z.string(),
  cta: z.string().optional(), services: z.array(z.object({ name:z.string(), description:z.string(), priceFrom:z.string().optional() })).default([]),
  gallery: z.array(url).default([]), hours: z.array(z.object({ day:z.string(), open:z.string(), close:z.string(), closed:z.boolean().optional() })).default([]),
  address: z.string().optional(), phone: z.string().optional(), whatsapp: z.string().optional(),
  instagram: url.optional(), facebook: url.optional(), mapsUrl: url.optional(),
  reviews: z.array(z.object({ text:z.string(), author:z.string(), rating:z.number().min(1).max(5) })).default([]),
  faqs: z.array(z.object({ question:z.string(), answer:z.string() })).default([]),
  fictional: z.boolean().default(true), watermark: z.boolean().default(true),
});
export type Business = z.infer<typeof BusinessSchema>;
