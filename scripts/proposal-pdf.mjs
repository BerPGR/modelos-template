import PDFDocument from 'pdfkit';
import { createWriteStream, mkdirSync, readFileSync } from 'node:fs';
import { finished } from 'node:stream/promises';
import { resolve } from 'node:path';

const labels={
  en:{title:'Website proposal',prepared:'Prepared for',optionA:'Option 1 · One-off build + monthly care',optionB:'Option 2 · No-upfront monthly plan',scope:'Scope',valid:'Offer valid until',next:'Next steps',contact:'Your contact',oneOff:'One-off build',monthly:'Monthly care plan',monthlyOnly:'Monthly plan'},
  pt:{title:'Proposta de site',prepared:'Preparada para',optionA:'Opção 1 · Criação + plano mensal de cuidado',optionB:'Opção 2 · Plano mensal sem entrada',scope:'Escopo',valid:'Proposta válida até',next:'Próximos passos',contact:'Seu contato',oneOff:'Criação do site',monthly:'Plano mensal de cuidado',monthlyOnly:'Plano mensal'},
  es:{title:'Propuesta de sitio web',prepared:'Preparada para',optionA:'Opción 1 · Creación + mantenimiento mensual',optionB:'Opción 2 · Plan mensual sin pago inicial',scope:'Alcance',valid:'Oferta válida hasta',next:'Próximos pasos',contact:'Tu contacto',oneOff:'Creación del sitio',monthly:'Mantenimiento mensual',monthlyOnly:'Plan mensual'},
  it:{title:'Proposta per il sito web',prepared:'Preparata per',optionA:'Opzione 1 · Realizzazione + assistenza mensile',optionB:'Opzione 2 · Piano mensile senza anticipo',scope:'Ambito del lavoro',valid:'Offerta valida fino al',next:'Prossimi passi',contact:'Il tuo contatto',oneOff:'Realizzazione del sito',monthly:'Assistenza mensile',monthlyOnly:'Piano mensile'},
  fr:{title:'Proposition de site web',prepared:'Préparée pour',optionA:'Option 1 · Création + suivi mensuel',optionB:'Option 2 · Forfait mensuel sans acompte',scope:'Périmètre',valid:'Offre valable jusqu’au',next:'Prochaines étapes',contact:'Votre contact',oneOff:'Création du site',monthly:'Suivi mensuel',monthlyOnly:'Forfait mensuel'},
  de:{title:'Angebot für die Website',prepared:'Erstellt für',optionA:'Option 1 · Einmalige Erstellung + monatliche Betreuung',optionB:'Option 2 · Monatlicher Plan ohne Startkosten',scope:'Leistungsumfang',valid:'Angebot gültig bis',next:'Nächste Schritte',contact:'Dein Kontakt',oneOff:'Einmalige Website-Erstellung',monthly:'Monatliche Betreuung',monthlyOnly:'Monatlicher Plan'},
  nl:{title:'Websitevoorstel',prepared:'Opgesteld voor',optionA:'Optie 1 · Eenmalige bouw + maandelijks onderhoud',optionB:'Optie 2 · Maandelijks plan zonder startkosten',scope:'Omvang',valid:'Aanbod geldig tot',next:'Volgende stappen',contact:'Jouw contact',oneOff:'Eenmalige bouw',monthly:'Maandelijks onderhoud',monthlyOnly:'Maandelijks plan'},
  pl:{title:'Oferta na stronę internetową',prepared:'Przygotowano dla',optionA:'Opcja 1 · Wykonanie + miesięczna opieka',optionB:'Opcja 2 · Plan miesięczny bez opłaty początkowej',scope:'Zakres prac',valid:'Oferta ważna do',next:'Następne kroki',contact:'Kontakt',oneOff:'Jednorazowe wykonanie',monthly:'Miesięczna opieka',monthlyOnly:'Plan miesięczny'},
};

const [configPath,proposalPath]=process.argv.slice(2);
if(!configPath||!proposalPath){
  console.error('Usage: npm run proposal -- src/config/leads/<lead>.json path/to/proposal.json');
  console.error('Proposal JSON: {"pricing":{"oneOffPlusCare":{"oneOff":"€…","monthlyCare":"€… / month"},"noUpfrontMonthly":"€… / month"},"scope":[…],"validUntil":"YYYY-MM-DD","nextSteps":[…],"contact":{"name":"…","email":"…","phone":"…"}}');
  process.exit(1);
}
const business=JSON.parse(readFileSync(resolve(configPath),'utf8'));
const proposal=JSON.parse(readFileSync(resolve(proposalPath),'utf8'));
const text=labels[business.locale];
if(!text)throw new Error(`Unsupported locale: ${business.locale}`);
if(!proposal.pricing?.oneOffPlusCare?.oneOff||!proposal.pricing?.oneOffPlusCare?.monthlyCare||!proposal.pricing?.noUpfrontMonthly||!proposal.scope?.length||!proposal.nextSteps?.length||!proposal.contact?.name||!proposal.contact?.email||!proposal.validUntil){
  throw new Error('Proposal JSON must include both pricing options, scope, validity date, next steps and contact name/email.');
}
const parsedValidity=new Date(`${proposal.validUntil}T00:00:00Z`);
if(!/^\d{4}-\d{2}-\d{2}$/.test(proposal.validUntil)||Number.isNaN(parsedValidity.valueOf())||parsedValidity.toISOString().slice(0,10)!==proposal.validUntil)throw new Error('validUntil must be a real calendar date in YYYY-MM-DD format.');
const locale={pt:'pt-PT',es:'es-ES',en:'en-GB',it:'it-IT',fr:'fr-FR',de:'de-DE',nl:'nl-NL',pl:'pl-PL'}[business.locale];
const validDate=new Intl.DateTimeFormat(locale,{dateStyle:'long',timeZone:'UTC'}).format(new Date(`${proposal.validUntil}T00:00:00Z`));
const output=resolve('output',`${business.slug}-proposal.pdf`);mkdirSync('output',{recursive:true});
const stream=createWriteStream(output);
const doc=new PDFDocument({size:'A4',margin:54,bufferPages:true});doc.pipe(stream);
doc.registerFont('Lato','public/fonts/lato-regular.ttf');doc.registerFont('Lato-Bold','public/fonts/lato-bold.ttf');
const accent=business.primaryColor||'#315bb7';
doc.rect(0,0,595,190).fill(accent);
doc.fillColor('#ffffff').font('Lato-Bold').fontSize(11).text(text.title.toUpperCase(),54,42,{characterSpacing:1.5});
doc.fontSize(29).text(business.businessName,54,76,{width:480});
doc.font('Lato').fontSize(12).text(`${text.prepared} · ${business.city}, ${business.country}`,54,139);
doc.fillColor('#20221f').font('Lato').fontSize(12).text(business.description,54,218,{width:480,lineGap:4});

function heading(value){doc.moveDown(1.15).font('Lato-Bold').fontSize(15).fillColor('#20221f').text(value);doc.moveDown(.4).font('Lato').fontSize(11);}
function row(label,value){doc.font('Lato-Bold').text(label,{continued:true});doc.font('Lato').text(`  ${value}`,{lineGap:4});}
heading(text.optionA);row(text.oneOff,proposal.pricing.oneOffPlusCare.oneOff);row(text.monthly,proposal.pricing.oneOffPlusCare.monthlyCare);
heading(text.optionB);row(text.monthlyOnly,proposal.pricing.noUpfrontMonthly);
heading(text.scope);for(const item of proposal.scope)doc.text(`•  ${item}`,{indent:10,lineGap:4});
heading(text.valid);doc.text(validDate);
heading(text.next);for(const item of proposal.nextSteps)doc.text(`•  ${item}`,{indent:10,lineGap:4});
heading(text.contact);doc.font('Lato-Bold').text(proposal.contact.name);doc.font('Lato').text(proposal.contact.email);if(proposal.contact.phone)doc.text(proposal.contact.phone);if(proposal.contact.website)doc.text(proposal.contact.website);
const pages=doc.bufferedPageRange();
for(let index=0;index<pages.count;index++){doc.switchToPage(pages.start+index);doc.font('Lato').fontSize(8).fillColor('#777').text(`${business.businessName} · ${index+1}/${pages.count}`,54,doc.page.height-34,{width:480,align:'right'});}
doc.end();await finished(stream);
console.log(`Saved ${output}`);
