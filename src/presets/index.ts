export const presets = {
  health: { label:'Health', font:'Lato', heading:'Lato', paper:'#f3f8f5', ink:'#193a32', accent:'#2f7562', muted:'#60736d', variant:'calm', order:['services','gallery','how','reviews','hours','location','faq'] },
  beauty: { label:'Beauty', font:'Lato', heading:'DejaVu Serif', paper:'#fff8f6', ink:'#402b31', accent:'#a95168', muted:'#806d72', variant:'editorial', order:['services','gallery','reviews','how','hours','location','faq'] },
  food: { label:'Food', font:'Lato', heading:'Liberation Serif', paper:'#fffaf0', ink:'#3a2d1c', accent:'#a84d1f', muted:'#756751', variant:'menu', order:['services','gallery','hours','reviews','how','location','faq'] },
  services: { label:'Local services', font:'Lato', heading:'Lato', paper:'#f4f6fb', ink:'#1e2a40', accent:'#315bb7', muted:'#64718a', variant:'bold', order:['services','gallery','how','reviews','hours','location','faq'] },
} as const;
