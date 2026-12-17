export function relativeLuminance(hex: string) {
  const channels=hex.replace('#','').match(/.{2}/g)?.map((part)=>parseInt(part,16)/255) ?? [];
  const linear=channels.map((value)=>value<=0.04045?value/12.92:((value+0.055)/1.055)**2.4);
  return 0.2126*linear[0]+0.7152*linear[1]+0.0722*linear[2];
}

export function contrastRatio(first: string, second: string) {
  const values=[relativeLuminance(first),relativeLuminance(second)].sort((a,b)=>b-a);
  return (values[0]+0.05)/(values[1]+0.05);
}

export function accessibleButtonText(background: string) {
  const white=contrastRatio(background,'#ffffff');
  const ink=contrastRatio(background,'#171717');
  return white>=ink?'#ffffff':'#171717';
}
