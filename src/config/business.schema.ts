import { z } from 'zod';
import { contrastRatio } from './contrast';
import { presets } from '../presets';

const url=z.string().url();
const imageSource=z.string().refine((value)=>{
  if(value.startsWith('/images/'))return true;
  try{return value.startsWith('https://')&&new URL(value).hostname==='images.unsplash.com'}catch{return false;}
},{message:'Use a self-hosted /images/... file or a resizable images.unsplash.com URL.'});
const weekday=z.enum(['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']);
const hoursEntry=z.object({dayOfWeek:weekday,open:z.string().optional(),close:z.string().optional(),closed:z.boolean().default(false)}).superRefine((entry,ctx)=>{
  if(!entry.closed&&(!entry.open||!entry.close))ctx.addIssue({code:'custom',message:'Open days need both open and close times.'});
});
export const BusinessSchema=z.object({
  slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  businessName:z.string().min(1), category:z.string().min(1), city:z.string().min(1), country:z.string().min(1),
  locale:z.enum(['pt','es','en','it','fr','de','nl','pl']), niche:z.enum(['health','beauty','food','services']),
  primaryColor:z.string().regex(/^#[0-9a-fA-F]{6}$/), heroImage:imageSource, heroImageAlt:z.string().min(4), logo:imageSource.optional(),
  title:z.string().min(1),description:z.string().min(1),headline:z.string().min(1),intro:z.string().min(1),
  cta:z.string().optional(),services:z.array(z.object({name:z.string(),description:z.string(),priceFrom:z.string().optional()})).default([]),
  gallery:z.array(z.object({src:imageSource,alt:z.string().min(4)})).default([]),
  hours:z.array(hoursEntry).default([]),
  address:z.object({streetAddress:z.string(),postalCode:z.string(),addressLocality:z.string(),addressRegion:z.string().optional(),addressCountry:z.string().length(2)}),
  addressLabel:z.string().optional(),phone:z.string().optional(),email:z.string().email().optional(),whatsapp:z.string().optional(),
  instagram:url.optional(),facebook:url.optional(),sameAs:z.array(url).default([]),mapsUrl:url.optional(),websiteUrl:url.optional(),menuUrl:url.optional(),
  reviews:z.array(z.object({text:z.string(),author:z.string(),rating:z.number().min(1).max(5)})).default([]),
  faqs:z.array(z.object({question:z.string(),answer:z.string()})).default([]),
  fictional:z.boolean().default(true),watermark:z.boolean().default(true),
}).superRefine((business,ctx)=>{
  if(!/^#[0-9a-fA-F]{6}$/.test(business.primaryColor))return;
  const paper=presets[business.niche].paper;
  const ratio=contrastRatio(business.primaryColor,paper);
  if(ratio<4.5)ctx.addIssue({code:'custom',path:['primaryColor'],message:`primaryColor ${business.primaryColor} has ${ratio.toFixed(2)}:1 contrast against ${paper}; use a color with at least 4.5:1 for readable accent text.`});
  const days=business.hours.map((entry)=>entry.dayOfWeek);
  if(new Set(days).size!==days.length)ctx.addIssue({code:'custom',path:['hours'],message:'Each weekday can appear only once in opening hours.'});
  if(!business.fictional&&!business.email&&!business.phone&&!business.whatsapp)ctx.addIssue({code:'custom',path:['email'],message:'Final sites need a verified email, phone or WhatsApp contact so every call to action has a real destination.'});
});
export type Business=z.infer<typeof BusinessSchema>;

export function parseBusinessConfig(value:unknown,source:string):Business{
  const result=BusinessSchema.safeParse(value);
  if(!result.success){
    const details=result.error.issues.map((issue)=>`${issue.path.join('.')||'config'}: ${issue.message}`).join('\n');
    throw new Error(`Invalid business config at ${source}:\n${details}`);
  }
  return result.data;
}
