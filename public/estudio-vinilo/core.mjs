import {nestRectangles} from './nesting.mjs';
// Vinilo impreso en gran formato: 150 ppp es el estándar de salida.
export const DPI = 150;
// Anchos de rollo disponibles (cm). El ancho activo se elige en tiempo de ejecución.
export const ROLL_WIDTHS = [60, 100, 130];
export const MAX_LENGTH = 300;
export let SHEET_WIDTH = ROLL_WIDTHS[0];
export function setSheetWidth(width) {
  if (!ROLL_WIDTHS.includes(width)) throw new Error('Ancho de rollo no disponible.');
  SHEET_WIDTH = width;
  return SHEET_WIDTH;
}
export const px = cm => Math.round(cm / 2.54 * DPI);
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const bounds = item => item.rotation % 180 ? {w:item.h,h:item.w} : {w:item.w,h:item.h};
export function overlaps(a,b,gap=0) {
  const aa=bounds(a),bb=bounds(b);
  return a.x < b.x+bb.w+gap-0.001 && a.x+aa.w+gap > b.x+0.001 && a.y < b.y+bb.h+gap-0.001 && a.y+aa.h+gap > b.y+0.001;
}
export function validate(items,length,width=SHEET_WIDTH) {
  const outside=items.filter(i=>{const b=bounds(i);return ![i.x,i.y,i.w,i.h].every(Number.isFinite)||i.w<=0||i.h<=0||i.x<-.001||i.y<-.001||i.x+b.w>width+.001||i.y+b.h>length+.001;});
  const collisions=[];
  for(let a=0;a<items.length;a++)for(let b=a+1;b<items.length;b++)if(overlaps(items[a],items[b]))collisions.push([items[a].id,items[b].id]);
  return {outside,collisions};
}
export function pack(items,length,gap=.5,margin=.5,rotate=true) {
  return nestRectangles(items,length,gap,margin,rotate,{width:SHEET_WIDTH});
}
const crcTable=Uint32Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
export function crc32(bytes){let crc=0xffffffff;for(const b of bytes)crc=crcTable[(crc^b)&255]^(crc>>>8);return (crc^0xffffffff)>>>0;}
export function pngChunk(type,data){
  const block=new Uint8Array(data.length+12),dv=new DataView(block.buffer);
  dv.setUint32(0,data.length);for(let n=0;n<4;n++)block[4+n]=type.charCodeAt(n);
  block.set(data,8);dv.setUint32(data.length+8,crc32(block.subarray(4,data.length+8)));return block;
}
export function pngHeader(width,height,dpi=DPI){
  const ihdr=new Uint8Array(13),id=new DataView(ihdr.buffer);
  id.setUint32(0,width);id.setUint32(4,height);ihdr[8]=8;ihdr[9]=6;
  const phys=new Uint8Array(9),pd=new DataView(phys.buffer);
  pd.setUint32(0,Math.round(dpi/.0254));pd.setUint32(4,Math.round(dpi/.0254));phys[8]=1;
  return [new Uint8Array([137,80,78,71,13,10,26,10]),pngChunk('IHDR',ihdr),pngChunk('pHYs',phys)];
}
