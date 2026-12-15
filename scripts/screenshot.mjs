import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const slug=process.argv[2];
if(!slug){console.error('Usage: npm run screenshot -- <slug>');process.exit(1)}
const base=(process.env.PREVIEW_BASE_URL || 'http://localhost:4321').replace(/\/$/,'');
const browser=await chromium.launch({headless:true});
await mkdir('output',{recursive:true});
try{
  for(const [label,viewport] of [['mobile',{width:390,height:844}],['desktop',{width:1440,height:900}]]){
    const page=await browser.newPage({viewport,deviceScaleFactor:1});
    await page.goto(`${base}/preview/${slug}/`,{waitUntil:'networkidle'});
    const hero=page.locator('.hero');
    await hero.screenshot({path:`output/${slug}-${label}.png`});
    await page.close();
  }
  console.log(`Saved output/${slug}-mobile.png and output/${slug}-desktop.png`);
}finally{await browser.close()}
