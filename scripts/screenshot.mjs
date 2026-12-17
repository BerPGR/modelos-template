import { chromium } from 'playwright';
import { mkdir, readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const requested=process.argv[2];
if(!requested){console.error('Usage: npm run screenshot -- <slug|--all>');process.exit(1)}
const base=(process.env.PREVIEW_BASE_URL||'http://localhost:4321').replace(/\/$/,'');
const leadDir='src/config/leads';
const targets=requested==='--all'
  ? await Promise.all((await readdir(leadDir)).filter((file)=>file.endsWith('.json')).map(async(file)=>JSON.parse(await readFile(join(leadDir,file),'utf8'))))
  : [{slug:requested}];
const browser=await chromium.launch({headless:true});
await mkdir('output',{recursive:true});
const viewports=[['mobile',{width:390,height:844}],['desktop',{width:1440,height:900}]];
try{
  for(const lead of targets){
    for(const [label,viewport] of viewports){
      const page=await browser.newPage({viewport,deviceScaleFactor:1});
      const response=await page.goto(`${base}/preview/${lead.slug}/`,{waitUntil:'domcontentloaded',timeout:45000});
      if(!response?.ok())throw new Error(`${lead.slug} ${label}: preview returned ${response?.status()??'no response'}`);
      await page.evaluate(async()=>{await document.fonts.ready;return true});
      await page.evaluate(async()=>Promise.all([...document.images].map((image)=>image.decode().catch(()=>undefined))));
      const checks=await page.evaluate(()=>{
        const brokenImages=[...document.images].filter((image)=>!image.complete||image.naturalWidth===0).map((image)=>image.currentSrc||image.src);
        const brokenAnchors=[...document.querySelectorAll('a[href^="#"]')].map((link)=>link.getAttribute('href')).filter((href)=>href!=='#'&&!document.getElementById(href.slice(1)));
        const rect=(selector)=>{const el=document.querySelector(selector);return el?el.getBoundingClientRect():null};
        const water=rect('.watermark'),wa=rect('.floating-wa');
        const overlap=Boolean(water&&wa&&water.left<wa.right&&water.right>wa.left&&water.top<wa.bottom&&water.bottom>wa.top);
        return {brokenImages,brokenAnchors,overlap,horizontalOverflow:document.documentElement.scrollWidth>window.innerWidth};
      });
      const issues=[];
      if(checks.brokenImages.length)issues.push(`broken images: ${checks.brokenImages.join(', ')}`);
      if(checks.brokenAnchors.length)issues.push(`broken anchors: ${checks.brokenAnchors.join(', ')}`);
      if(checks.overlap)issues.push('concept watermark overlaps WhatsApp button');
      if(checks.horizontalOverflow)issues.push('horizontal page overflow');
      if(issues.length)throw new Error(`${lead.slug} ${label}: ${issues.join('; ')}`);
      await page.screenshot({path:`output/${lead.slug}-${label}.png`,fullPage:false,animations:'disabled'});
      await page.close();
    }
    console.log(`Captured ${lead.slug}: mobile + desktop first viewport`);
  }
  console.log(`Screenshots saved to output/ (${targets.length*viewports.length} captures).`);
}finally{await browser.close()}
