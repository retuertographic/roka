// Umbrales pensados para una salida de 150 ppp (vinilo impreso en gran formato).
export const GOOD_DPI = 130;
export const FAIR_DPI = 90;
export function resolutionStatus(dpi){
  if(dpi>=GOOD_DPI)return {level:'good',label:'Buena resolución',hint:'Detalle adecuado para vinilo a 150 ppp.'};
  if(dpi>=FAIR_DPI)return {level:'fair',label:'Resolución aceptable',hint:'Puede perder detalle fino al imprimir.'};
  return {level:'poor',label:'Baja resolución',hint:'Reduce el tamaño o sube un archivo más grande.'};
}

