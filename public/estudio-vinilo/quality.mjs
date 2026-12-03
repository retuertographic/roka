// Umbrales pensados para una salida de 150 ppp (vinilo impreso en gran formato).
export const GOOD_DPI = 130;
export const FAIR_DPI = 90;
export function resolutionStatus(dpi){
  if(dpi>=GOOD_DPI)return {level:'good',label:'Buena resolución',hint:'Detalle adecuado para vinilo a 150 ppp.'};
  if(dpi>=FAIR_DPI)return {level:'fair',label:'Resolución aceptable',hint:'Puede perder detalle fino al imprimir.'};
  return {level:'poor',label:'Baja resolución',hint:'Reduce el tamaño o sube un archivo más grande.'};
}

// Preserve the source RGB and existing alpha. The model contributes only its matte.
export function applyAlphaMatte(source,matte){
  if(source.length!==matte.length||source.length%4)throw new Error('La máscara no coincide con la imagen.');
  const result=new Uint8ClampedArray(source);
  for(let i=3;i<result.length;i+=4)result[i]=Math.round(source[i]*matte[i]/255);
  return result;
}
