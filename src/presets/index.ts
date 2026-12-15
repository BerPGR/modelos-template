export const presets = {
  health: { label:'Health', font:'"DM Sans", sans-serif', heading:'"DM Serif Display", Georgia, serif', paper:'#f3f8f5', ink:'#193a32', accent:'#2f7562', muted:'#60736d', variant:'calm', order:['services','how','reviews','hours','location','faq'] },
  beauty: { label:'Beauty', font:'"DM Sans", sans-serif', heading:'"Playfair Display", Georgia, serif', paper:'#fff8f6', ink:'#402b31', accent:'#a95168', muted:'#806d72', variant:'editorial', order:['services','gallery','reviews','how','hours','location','faq'] },
  food: { label:'Food', font:'"DM Sans", sans-serif', heading:'"Fraunces", Georgia, serif', paper:'#fffaf0', ink:'#3a2d1c', accent:'#b75c25', muted:'#756751', variant:'menu', order:['services','gallery','hours','reviews','how','location','faq'] },
  services: { label:'Local services', font:'"DM Sans", sans-serif', heading:'"Space Grotesk", sans-serif', paper:'#f4f6fb', ink:'#1e2a40', accent:'#315bb7', muted:'#64718a', variant:'bold', order:['services','how','reviews','hours','location','faq'] },
} as const;
