import PDFDocument from 'pdfkit';
import { createWriteStream, mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const [configPath,price,deadline,...included]=process.argv.slice(2);
if(!configPath||!price||!deadline||!included.length){
  console.error('Usage: npm run proposal -- src/config/leads/<lead>.json "€490" "10 business days" "Responsive website" "Local SEO basics"');process.exit(1);
}
const config=JSON.parse(readFileSync(resolve(configPath),'utf8'));
const out=resolve('output',`${config.slug}-proposal.pdf`);mkdirSync(dirname(out),{recursive:true});
const doc=new PDFDocument({size:'A4',margin:56});doc.pipe(createWriteStream(out));
doc.rect(0,0,595,190).fill(config.primaryColor || '#315bb7');
doc.fillColor('#ffffff').fontSize(11).text('WEBSITE PROPOSAL',56,48,{characterSpacing:2});
doc.fontSize(32).text(config.businessName,56,82,{width:480});
doc.fontSize(13).text(`${config.city}, ${config.country}`,56,139);
doc.fillColor('#20221f').fontSize(13).text(`A clear, welcoming website designed for ${config.businessName}.`,56,230,{width:480,lineGap:5});
doc.moveDown(2).fontSize(18).text('Included');doc.moveDown(.6).fontSize(12);
for(const item of included)doc.text(`•  ${item}`,{indent:8,lineGap:5});
doc.moveDown(2).fontSize(18).text('Investment');doc.moveDown(.6).fontSize(13).text(price);
doc.moveDown(1.3).fontSize(18).text('Estimated delivery');doc.moveDown(.6).fontSize(13).text(deadline);
doc.moveDown(3).fontSize(10).fillColor('#666666').text(`Prepared for ${config.businessName}. Scope and details can be adjusted together.`,{width:480});
doc.end();
console.log(`Saved ${out}`);
