import {usedLength} from './nesting.mjs';
import {resolutionStatus,applyAlphaMatte,GOOD_DPI} from './quality.mjs';
import {DPI,SHEET_WIDTH,ROLL_WIDTHS,MAX_LENGTH,setSheetWidth,px,clamp,bounds,validate,pack} from './core.mjs';
import {encodePNG} from './png.mjs';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const icons={
 'help':'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3h.01"/>',
 'arrow-up-right':'<path d="M6 18 18 6M6 6h12v12"/>',
 'layout':'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M9 10h12"/>',
 'shield':'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z"/><path d="m8 12 3 3 5-6"/>',
 'upload':'<path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',
 'lock':'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 'sparkles':'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5zM20 2v4m-2-2h4"/>',
 'undo':'<path d="M4 10h10a6 6 0 0 1 0 12M4 10l5-5M4 10l5 5"/>',
 'redo':'<path d="M20 10H10a6 6 0 0 0 0 12m14-12-5-5m5 5-5 5"/>',
 'copy':'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
 'rotate':'<path d="M5 6a8 8 0 1 1-2 9M5 6V1M5 6h5"/>',
 'trash':'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
 'plus':'<path d="M12 4v16M4 12h16"/>',
 'download':'<path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4"/>',
 'check-circle':'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 6-6"/>',
 'message':'<path d="M21 11a9 9 0 0 1-13 8L3 21l2-5a9 9 0 1 1 16-5Z"/><path d="M8 9h8m-8 4h5"/>',
 'info':'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>'
};
$$('[data-icon]').forEach(e=>e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[e.dataset.icon]||''}</svg>`);
const assets=new Map();
let items=[],selected=null,length=100,zoom=1,scale=6,sheetBg='checker',history=[],future=[],busy=false,dirty=false;
let downloadURL=null,drag=null,toastTimer;
const uid=()=>crypto.randomUUID();
const num=(v,d=1)=>Number(v).toLocaleString('es-ES',{maximumFractionDigits:d});
const selectedItem=()=>items.find(i=>i.id===selected);
function toast(message){$('#toast').textContent=message;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,5500);}
function getSnapshot(){return JSON.stringify({items,length,width:SHEET_WIDTH,selected});}
function remember(){history.push(getSnapshot());if(history.length>30)history.shift();future=[];dirty=true;}
function restore(snapshot){const s=JSON.parse(snapshot);items=s.items;length=s.length;if(ROLL_WIDTHS.includes(s.width))setSheetWidth(s.width);selected=s.selected;$('#sheetLength').value=length;renderAll();}
function undo(){if(!history.length||busy)return;future.push(getSnapshot());restore(history.pop());dirty=true;}
function redo(){if(!future.length||busy)return;history.push(getSnapshot());restore(future.pop());dirty=true;}
function makeCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function thumbnail(canvas){const c=makeCanvas(90,90),ctx=c.getContext('2d');const f=Math.min(90/canvas.width,90/canvas.height);ctx.drawImage(canvas,(90-canvas.width*f)/2,(90-canvas.height*f)/2,canvas.width*f,canvas.height*f);return c.toDataURL('image/png');}
function analyze(canvas){
  const c=makeCanvas(160,160);c.getContext('2d').drawImage(canvas,0,0,160,160);const p=c.getContext('2d').getImageData(0,0,160,160).data;
  let clear=0,partial=0;for(let i=3;i<p.length;i+=4){if(p[i]===0)clear++;else if(p[i]<255)partial++;}
  return {transparent:clear>0,partial:partial>100};
}
function registerAsset(canvas,name,sourceWidth=canvas.width,sourceHeight=canvas.height){
  if([...assets.values()].reduce((s,a)=>s+a.canvas.width*a.canvas.height,0)+canvas.width*canvas.height>70000000)throw new Error('Este proyecto ya contiene muchas imágenes. Guarda el proyecto y trabaja en otra plancha para mantener el navegador fluido.');
  const asset={id:uid(),name,canvas,sourceWidth,sourceHeight,thumbnail:thumbnail(canvas),...analyze(canvas)};assets.set(asset.id,asset);return asset;
}
async function readImage(file){
  if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw new Error('Usa una imagen PNG, JPG o WebP.');
  if(file.size>30*1024*1024)throw new Error('Cada imagen puede ocupar hasta 30 MB.');
  let bmp;try{bmp=await createImageBitmap(file);}catch{throw new Error('No se puede abrir esa imagen. Comprueba que el archivo esté completo.');}
  if(bmp.width*bmp.height>32000000){bmp.close();throw new Error('La imagen supera 32 megapíxeles. Reduce sus dimensiones antes de subirla.');}
  const c=makeCanvas(bmp.width,bmp.height);c.getContext('2d').drawImage(bmp,0,0);bmp.close();return c;
}
function fitNewAsset(asset,width){
  let w=width||Math.min(20,asset.canvas.width/DPI*2.54),h=w*asset.canvas.height/asset.canvas.width;
  w=Math.max(.1,w);h=Math.max(.1,h);
  const f=Math.min(1,(SHEET_WIDTH-1)/w,(MAX_LENGTH-1)/h);w*=f;h*=f;
  return {id:uid(),assetId:asset.id,x:.5,y:.5,w,h,rotation:0};
}
function packSettings(){return {gap:clamp(Number($('#gap').value)||.5,.5,5),margin:clamp(Number($('#margin').value)||.5,.5,5)};}
function placeWithExisting(additions){
  const {gap,margin}=packSettings(),all=[...items,...additions];
  let result=pack(all,length,gap,margin),newLength=length;
  if(!result){
    for(let n=Math.min(MAX_LENGTH,Math.ceil((length+10)/10)*10);n<=MAX_LENGTH;n+=10){result=pack(all,n,gap,margin);if(result){newLength=n;break;}}
  }
  if(!result)throw new Error(`Los diseños no caben en ${SHEET_WIDTH} cm de ancho y hasta ${MAX_LENGTH} cm de largo. Elige un rollo más ancho o reduce el tamaño, las copias o los márgenes.`);
  remember();items=result;selected=additions[additions.length-1].id;length=newLength;$('#sheetLength').value=length;renderAll();
}
async function uploadFiles(files){
  if(busy)return;busy=true;
  try{
    const additions=[],failed=[];
    for(const file of Array.from(files).slice(0,30)){
      try{const canvas=await readImage(file);const a=registerAsset(canvas,file.name);additions.push(fitNewAsset(a));}catch(e){failed.push(`${file.name}: ${e.message}`);}
    }
    if(additions.length){placeWithExisting(additions);toast(`${additions.length} diseño${additions.length>1?'s':''} añadido${additions.length>1?'s':''}. Ajusta sus medidas en centímetros.`);}
    if(failed.length)toast(failed.join(' · '));
  }catch(e){toast(e.message);}finally{busy=false;$('#sheetFiles').value='';renderAll();}
}
$('#uploadSheet').onclick=$('#emptyUpload').onclick=()=>$('#sheetFiles').click();
$('#sheetFiles').onchange=e=>uploadFiles(e.target.files);
function dropzone(node,callback){
  node.addEventListener('dragover',e=>{e.preventDefault();node.classList.add('dragover');});
  node.addEventListener('dragleave',()=>node.classList.remove('dragover'));
  node.addEventListener('drop',e=>{e.preventDefault();node.classList.remove('dragover');callback(e.dataTransfer.files);});
}
dropzone($('#uploadSheet'),uploadFiles);dropzone($('#sheetViewport'),uploadFiles);
function drawItem(ctx,item,f,offsetY=0){
  const a=assets.get(item.assetId);if(!a)return;
  const b=bounds(item);ctx.save();ctx.translate((item.x+b.w/2)*f,(item.y+b.h/2)*f-offsetY);ctx.rotate(item.rotation*Math.PI/180);ctx.drawImage(a.canvas,-item.w*f/2,-item.h*f/2,item.w*f,item.h*f);ctx.restore();
}
function renderSheet(){
  const viewport=$('#sheetViewport'),canvas=$('#sheetCanvas');
  scale=Math.max(2,Math.min((viewport.clientWidth-90)/SHEET_WIDTH,(viewport.clientHeight-65)/Math.min(length,100)))*zoom;
  const w=SHEET_WIDTH*scale,h=length*scale,dpr=Math.min(devicePixelRatio||1,2);
  $('#sheetWrap').style.width=`${w}px`;$('#sheetWrap').style.height=`${h}px`;
  canvas.style.width=`${w}px`;canvas.style.height=`${h}px`;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);
  for(const i of items)drawItem(ctx,i,scale);
  const item=selectedItem();
  if(item){
    const b=bounds(item);ctx.save();ctx.strokeStyle='#3b82f6';ctx.lineWidth=1.5;ctx.strokeRect(item.x*scale,item.y*scale,b.w*scale,b.h*scale);
    for(const [x,y] of [[item.x,item.y],[item.x+b.w,item.y],[item.x,item.y+b.h],[item.x+b.w,item.y+b.h]]){ctx.fillStyle='#fff';ctx.fillRect(x*scale-3,y*scale-3,6,6);ctx.strokeRect(x*scale-3,y*scale-3,6,6);}ctx.restore();
  }
  $('#emptyCanvas').hidden=items.length>0;
  const step=SHEET_WIDTH>60?10:5,ruler=$('#topRuler');ruler.style.backgroundSize=`calc(100% / ${scale>=4?SHEET_WIDTH:SHEET_WIDTH/5}) 4px`;
  ruler.replaceChildren();for(let x=0;x<=SHEET_WIDTH;x+=step){const s=document.createElement('span');s.style.left=`${x/SHEET_WIDTH*100}%`;s.textContent=x;ruler.append(s);}
  $('#leftRuler').replaceChildren();for(let y=0;y<=length;y+=10){const s=document.createElement('span');s.style.top=`${y/length*100}%`;s.textContent=y;$('#leftRuler').append(s);}
  $('#zoomValue').textContent=`${Math.round(zoom*100)}%`;
}
function effectiveDPI(item){const a=assets.get(item.assetId);return Math.min(a.sourceWidth/item.w*2.54,a.sourceHeight/item.h*2.54);}
function renderAssets(){
  const list=$('#assetList');list.replaceChildren();
  const activeIds=[...new Set(items.map(i=>i.assetId))];
  for(const id of activeIds){
    const a=assets.get(id),count=items.filter(i=>i.assetId===id).length;
    const button=document.createElement('button');button.className='asset-row'+(selectedItem()?.assetId===id?' active':'');
    const img=document.createElement('img');img.src=a.thumbnail;img.alt='';
    const div=document.createElement('div'),name=document.createElement('b'),meta=document.createElement('small'),copies=document.createElement('span');
    name.textContent=a.name;meta.textContent=`${num(a.canvas.width,0)} × ${num(a.canvas.height,0)} px`;copies.textContent=`×${count}`;
    div.append(name,meta);button.append(img,div,copies);button.onclick=()=>{selected=items.find(i=>i.assetId===id).id;renderAll();};list.append(button);
  }
  $('#fileCount').textContent=activeIds.length;
}
function renderInspector(){
  const i=selectedItem();$('#selectionControls').hidden=!i;$('#noSelection').hidden=!!i;
  for(const id of ['duplicate','rotate','rotateInspector','removeBackground','remove'])$('#'+id).disabled=!i||busy;
  if(!i)return;const a=assets.get(i.assetId),dpi=effectiveDPI(i);
  $('#selectionName').textContent=a.name+(i.rotation?` · giro ${i.rotation}°`:'');
  for(const [id,k] of [['itemWidth','w'],['itemHeight','h'],['itemX','x'],['itemY','y']])$('#'+id).value=Number(i[k].toFixed(2));
  const quality=resolutionStatus(dpi);
  $('#quality').className=`quality quality-${quality.level}`;
  $('#quality').replaceChildren();
  const label=document.createElement('strong'),detail=document.createElement('span');
  label.textContent=quality.label;detail.textContent=`${Math.round(dpi)} ppp de origen · ${quality.hint}`;
  $('#quality').append(label,detail);
  $('#backgroundInfo').textContent=a.transparent?'✓ La imagen contiene transparencia.':'Fondo opaco · puedes quitarlo con «Eliminar fondo».';
}
function renderAll(){
  if(!busy&&nestingReportSnapshot&&nestingReportSnapshot!==getSnapshot()){$('#nestingStatus').hidden=true;nestingReportSnapshot=null;}
  $('#canvasSize').textContent=`${SHEET_WIDTH} × ${num(length)} cm`;
  $('#specWidth').firstChild.textContent=SHEET_WIDTH;
  for(const id of ['itemWidth','itemX'])$('#'+id).max=SHEET_WIDTH;
  $$('[data-roll]').forEach(b=>{const active=Number(b.dataset.roll)===SHEET_WIDTH;b.classList.toggle('chosen',active);b.setAttribute('aria-pressed',String(active));});
  $('#summaryCount').textContent=`${items.length} diseño${items.length===1?'':'s'} en tu plancha`;
  $('#summaryPixels').textContent=`${num(px(SHEET_WIDTH),0)} × ${num(px(length),0)} px · ${DPI} ppp · Fondo transparente`;
  const v=validate(items,length),warning=v.outside.length?`${v.outside.length} diseño(s) fuera de la plancha. Ajusta su posición o el largo.`:v.collisions.length?'Hay diseños superpuestos. Distribuye o ajusta sus posiciones.':'';
  $('#sheetWarning').hidden=!warning;$('#sheetWarning').textContent=warning;
  $('#exportSheet').disabled=!items.length||busy;
  $('#autoPack').disabled=!items.length||busy;
  $('#undo').disabled=!history.length||busy;$('#redo').disabled=!future.length||busy;
  $$('[data-length]').forEach(b=>b.classList.toggle('chosen',Number(b.dataset.length)===length));
  renderAssets();renderInspector();renderSheet();
}
function setLength(value){
  const n=Number(value);if(!Number.isFinite(n)||n<10||n>MAX_LENGTH){toast(`El largo debe estar entre 10 y ${MAX_LENGTH} cm.`);$('#sheetLength').value=length;return;}
  if(n===length)return;remember();length=Math.round(n*10)/10;$('#sheetLength').value=length;renderAll();
}
function setRollWidth(value){
  const n=Number(value);if(!ROLL_WIDTHS.includes(n)||n===SHEET_WIDTH||busy)return;
  remember();setSheetWidth(n);
  let tooWide=0;
  for(const i of items){const b=bounds(i);if(b.w>n)tooWide++;i.x=clamp(i.x,0,Math.max(0,n-b.w));}
  renderAll();
  toast(tooWide?`${tooWide} diseño(s) no caben en ${n} cm. Redúcelos, gíralos o elige un rollo más ancho.`:`Rollo de ${n} cm de ancho. Pulsa «Distribuir automáticamente» para aprovecharlo.`);
}
$$('[data-roll]').forEach(b=>b.onclick=()=>setRollWidth(b.dataset.roll));
$('#sheetLength').onchange=$('#sheetLength').onblur=e=>setLength(e.target.value);$$('[data-length]').forEach(b=>b.onclick=()=>setLength(b.dataset.length));
for(const id of ['gap','margin'])$('#'+id).onchange=e=>{e.target.value=clamp(Number(e.target.value)||.5,.5,5);};
let nestingJob=null,nestingReportSnapshot=null;
function finishNesting(){
  nestingJob?.restoreControls();nestingJob?.worker.terminate();clearTimeout(nestingJob?.timer);nestingJob=null;busy=false;
  $('#cancelNesting').hidden=true;
  $('#nestingButtonLabel').textContent='Distribuir automáticamente';renderAll();
}
$('#cancelNesting').onclick=()=>{finishNesting();$('#nestingStatus').textContent='Anidado cancelado. Tu montaje sigue igual.';};
$('#autoPack').onclick=()=>{
  if(busy||!items.length)return;
  const {gap,margin}=packSettings(),before=usedLength(items,margin);
  $('#gap').value=gap;$('#margin').value=margin;
  const status=$('#nestingStatus');status.hidden=false;status.textContent='Buscando una distribución más compacta…';
  $('#nestingButtonLabel').textContent='Anidando…';$('#cancelNesting').hidden=false;
  busy=true;renderAll();
  // Freeze edits while the worker solves; cancellation is always available.
  const controls=$$('button,input,select');
  const disabled=controls.map(el=>[el,el.disabled]);controls.forEach(el=>{if(el.id!=='cancelNesting')el.disabled=true;});
  const restoreControls=()=>disabled.forEach(([el,value])=>el.disabled=value);
  try{
    const worker=new Worker(new URL('./nesting-worker.mjs',import.meta.url),{type:'module'});
    const originalSnapshot=getSnapshot();
    const originalFinish=()=>finishNesting();
    const timer=setTimeout(()=>{originalFinish();status.textContent='El cálculo está tardando demasiado. Tu montaje sigue igual; prueba con menos diseños.';},60000);
    nestingJob={worker,timer,restoreControls};
    worker.onerror=()=>{originalFinish();status.textContent='No se pudo completar el anidado. Tu montaje sigue igual.';};
    worker.onmessage=({data})=>{
      if(data.type==='progress'){status.textContent=`Probando posiciones y giros… ${data.value}%`;return;}
      if(data.type==='result'&&data.items){
        if(getSnapshot()!==originalSnapshot){originalFinish();status.textContent='El montaje ha cambiado. Pulsa de nuevo para anidar la versión actual.';return;}
        remember();items=data.items;const after=usedLength(items,margin),saved=Math.max(0,before-after);
        originalFinish();nestingReportSnapshot=getSnapshot();status.hidden=false;
        status.textContent=`Ocupación: ${num(after)} cm de largo`+(saved>.05?` · ${num(saved)} cm menos`:' · distribución más compacta encontrada')+` · separación ${num(gap)} cm · borde ${num(margin)} cm.`;
      }else{originalFinish();status.textContent='No caben manteniendo el margen de corte. Aumenta el largo de la plancha o reduce las copias.';}
    };
    worker.postMessage({items,length,width:SHEET_WIDTH,gap,margin});
  }catch{restoreControls();finishNesting();status.textContent='No se pudo iniciar el anidado. Tu montaje sigue igual.';}
};

function modifyField(key,value){
  const i=selectedItem();if(!i||busy)return;const n=Number(value);
  if(!Number.isFinite(n)||(['w','h'].includes(key)&&n<.1)){toast('Introduce una medida válida, de al menos 0,1 cm.');renderInspector();return;}
  if(Math.abs(n-i[key])<.005)return;
  const next={...i,[key]:n};
  if($('#lockRatio').checked){if(key==='w')next.h=i.h*n/i.w;if(key==='h')next.w=i.w*n/i.h;}
  const b=bounds(next);
  if(b.w>SHEET_WIDTH||b.h>MAX_LENGTH){toast(`El diseño supera el ancho del rollo (${SHEET_WIDTH} cm) o el largo máximo de ${MAX_LENGTH} cm.`);renderInspector();return;}
  next.x=clamp(next.x,0,SHEET_WIDTH-b.w);next.y=clamp(next.y,0,Math.max(0,length-b.h));
  remember();Object.assign(i,next);renderAll();
}
for(const [id,k]of [['itemWidth','w'],['itemHeight','h'],['itemX','x'],['itemY','y']])$('#'+id).onchange=$('#'+id).onblur=e=>modifyField(k,e.target.value);
function addCopies(count){
  const i=selectedItem();if(!i)return;
  const n=Number(count);if(!Number.isInteger(n)||n<1||n>100)return toast('Añade entre 1 y 100 copias cada vez.');
  if(items.length+n>300)return toast('Puedes colocar hasta 300 diseños por plancha.');
  try{placeWithExisting(Array.from({length:n},()=>({...i,id:uid()})));toast(`${n} copia${n>1?'s':''} añadida${n>1?'s':''}.`);}catch(e){toast(e.message);}
}
$('#addCopies').onclick=()=>addCopies($('#copies').value);$('#duplicate').onclick=()=>addCopies(1);
$('#rotateInspector').onclick=$('#rotate').onclick=()=>{
  const i=selectedItem();if(!i||busy)return;const next={...i,rotation:(i.rotation+90)%360},b=bounds(next);
  if(b.w>SHEET_WIDTH||b.h>length)return toast('El diseño girado no cabe. Reduce su tamaño o aumenta el largo.');
  remember();Object.assign(i,next,{x:clamp(i.x,0,SHEET_WIDTH-b.w),y:clamp(i.y,0,length-b.h)});renderAll();
};
function removeSelected(){if(!selected||busy)return;remember();items=items.filter(i=>i.id!==selected);selected=items.at(-1)?.id||null;renderAll();}
$('#remove').onclick=removeSelected;$('#undo').onclick=undo;$('#redo').onclick=redo;
function canvasPoint(e){const r=$('#sheetCanvas').getBoundingClientRect();return {x:(e.clientX-r.left)/scale,y:(e.clientY-r.top)/scale};}
$('#sheetCanvas').addEventListener('pointerdown',e=>{
  if(busy)return;const p=canvasPoint(e);
  selected=[...items].reverse().find(i=>{const b=bounds(i);return p.x>=i.x&&p.x<=i.x+b.w&&p.y>=i.y&&p.y<=i.y+b.h;})?.id||null;
  const i=selectedItem();if(i){drag={start:p,x:i.x,y:i.y,before:getSnapshot(),moved:false};$('#sheetCanvas').setPointerCapture(e.pointerId);}
  renderAll();$('#sheetCanvas').focus({preventScroll:true});
});
$('#sheetCanvas').addEventListener('pointermove',e=>{
  if(!drag)return;const i=selectedItem(),p=canvasPoint(e),b=bounds(i);
  i.x=clamp(Math.round((drag.x+p.x-drag.start.x)*10)/10,0,SHEET_WIDTH-b.w);i.y=clamp(Math.round((drag.y+p.y-drag.start.y)*10)/10,0,Math.max(0,length-b.h));
  drag.moved=true;renderSheet();renderInspector();
});
function endDrag(){if(drag?.moved){history.push(drag.before);if(history.length>30)history.shift();future=[];dirty=true;}drag=null;renderAll();}
$('#sheetCanvas').addEventListener('pointerup',endDrag);$('#sheetCanvas').addEventListener('pointercancel',endDrag);
document.addEventListener('keydown',e=>{
  if(['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)||$('dialog[open]'))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo();return;}
  if(e.target!==$('#sheetCanvas'))return;
  if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();removeSelected();}
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)&&selectedItem()){
    e.preventDefault();const i=selectedItem(),step=e.shiftKey?1:.1;const k=['ArrowLeft','ArrowRight'].includes(e.key)?'x':'y';modifyField(k,i[k]+(['ArrowLeft','ArrowUp'].includes(e.key)?-step:step));
  }
});
$('#zoomIn').onclick=()=>{zoom=clamp(zoom+.25,.5,3);renderSheet();};$('#zoomOut').onclick=()=>{zoom=clamp(zoom-.25,.5,3);renderSheet();};$('#zoomFit').onclick=()=>{zoom=1;renderSheet();};
$$('[data-sheet-bg]').forEach(b=>b.onclick=()=>{sheetBg=b.dataset.sheetBg;$('#sheetCanvas').className=sheetBg==='checker'?'':`bg-${sheetBg}`;$$('[data-sheet-bg]').forEach(x=>x.classList.toggle('active',x===b));});
function demoArt(){
  // Pegatina de ejemplo, sin marcas: círculo con rayos y texto.
  const c=makeCanvas(1200,1200),ctx=c.getContext('2d');
  ctx.fillStyle='#ff5a1f';for(let n=0;n<16;n++){ctx.save();ctx.translate(600,600);ctx.rotate(n*Math.PI/8);ctx.fillRect(-30,-560,60,1120);ctx.restore();}
  ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(600,600,470,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#111111';ctx.beginPath();ctx.arc(600,600,440,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.font='900 210px Arial';ctx.fillText('GOOD',600,570);ctx.fillText('VIBES',600,770);
  ctx.font='bold 40px Arial';ctx.fillStyle='#ff5a1f';ctx.fillText('HECHO PARA DESTACAR',600,880);
  return c;
}
$('#sheetDemo').onclick=()=>{
  try{const a=registerAsset(demoArt(),'Ejemplo · Pegatina.png');placeWithExisting([fitNewAsset(a,24),fitNewAsset(a,16),fitNewAsset(a,10)]);toast('Ejemplo cargado. Puedes cambiar sus medidas y probar la exportación.');}catch(e){toast(e.message);}
};
function downloadBlob(blob,name){
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function exportIssues(){
  const v=validate(items,length),low=items.filter(i=>effectiveDPI(i)<GOOD_DPI),opaque=items.filter(i=>!assets.get(i.assetId).transparent);
  const issues=[];if(v.outside.length)issues.push({error:true,text:`${v.outside.length} diseño(s) fuera de la plancha. Corrige las posiciones o el largo antes de exportar.`});
  if(v.collisions.length)issues.push({error:true,text:'Hay diseños superpuestos. Sepáralos antes de exportar para no imprimirlos unidos.'});
  if(low.length)issues.push({text:`${low.length} diseño(s) con menos de ${GOOD_DPI} ppp de origen. Exportar a ${DPI} ppp no añade detalle.`});
  if(opaque.length)issues.push({text:`${opaque.length} diseño(s) tienen fondo opaco. El PNG conserva ese fondo y se imprimirá. Usa «Eliminar fondo» en el paso 02.`});
  return issues;
}
$('#exportSheet').onclick=()=>{
  const issues=exportIssues();$('#exportSummary').innerHTML=`<b>${SHEET_WIDTH} × ${num(length)} cm</b><br>${items.length} diseños · ${num(px(SHEET_WIDTH),0)} × ${num(px(length),0)} px<br>PNG · ${DPI} ppp · sin fondo añadido`;
  $('#exportNote').textContent=`El PNG conserva el ancho de ${SHEET_WIDTH} cm, el largo elegido y la resolución de ${DPI} ppp. La transparencia de cada diseño se conserva.`;
  $('#exportIssues').replaceChildren();issues.forEach(issue=>{const p=document.createElement('p');p.className='issue'+(issue.error?' error':'');p.textContent=issue.text;$('#exportIssues').append(p);});
  $('#confirmExport').disabled=issues.some(i=>i.error);$('#confirmExport').hidden=false;$('#exportProgress').hidden=true;$('#exportDone').hidden=true;$('#exportDialog').showModal();
};
$('#confirmExport').onclick=async()=>{
  if(busy||!items.length||exportIssues().some(i=>i.error))return;
  busy=true;$('#confirmExport').disabled=true;$('#exportProgress').hidden=false;
  const frozen=items.map(i=>({...i})),w=px(SHEET_WIDTH),h=px(length),canvas=makeCanvas(w,128),ctx=canvas.getContext('2d',{willReadFrequently:true});
  try{
    const blob=await encodePNG(w,h,(y,rows)=>{
      if(canvas.height!==rows)canvas.height=rows;
      ctx.clearRect(0,0,w,rows);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
      const f=DPI/2.54;for(const i of frozen){const b=bounds(i);if((i.y+b.h)*f<y||i.y*f>y+rows)continue;drawItem(ctx,i,f,y);}
      return ctx.getImageData(0,0,w,rows).data;
    },p=>{$('#exportProgress progress').value=p;$('#exportProgress p').textContent=`Preparando el PNG… ${p}%`;});
    const base=$('#jobName').value.trim().replace(/[^\p{L}\p{N}_ -]/gu,'').slice(0,70)||'mi-plancha-vinilo';
    const name=`${base}-${SHEET_WIDTH}x${num(length)}cm-${DPI}ppp.png`;
    if(downloadURL)URL.revokeObjectURL(downloadURL);downloadURL=URL.createObjectURL(blob);
    $('#downloadAgain').href=downloadURL;$('#downloadAgain').download=name;$('#downloadAgain').click();
    $('#whatsappExport').href='https://wa.me/34605620857?text='+encodeURIComponent(`Hola Roka Creativa, he preparado una plancha de vinilo de ${SHEET_WIDTH} × ${num(length)} cm con ${items.length} diseños. Adjunto el PNG original a ${DPI} ppp como documento para que lo reviséis.`);
    $('#exportDone').hidden=false;$('#confirmExport').hidden=true;$('#exportProgress').hidden=true;
  }catch(e){toast(e.message);$('#exportProgress').hidden=true;}
  finally{busy=false;$('#confirmExport').disabled=false;canvas.width=1;canvas.height=1;renderAll();}
};
$('#helpOpen').onclick=()=>$('#helpDialog').showModal();
$$('[data-close]').forEach(b=>b.onclick=()=>{if(busy&&b.dataset.close==='exportDialog')return toast('Espera a que termine la exportación.');$('#'+b.dataset.close).close();});
$('#exportDialog').addEventListener('cancel',e=>{if(busy)e.preventDefault();});
$('#saveProject').onclick=async()=>{
  if(!items.length)return toast('Añade algún diseño antes de guardar el proyecto.');
  try{const used=[...new Set(items.map(i=>i.assetId))];const project={format:'roka-vinilo',version:1,width:SHEET_WIDTH,length,items,assets:used.map(id=>{const a=assets.get(id);return {id,name:a.name,sourceWidth:a.sourceWidth,sourceHeight:a.sourceHeight,data:a.canvas.toDataURL('image/png')};})};downloadBlob(new Blob([JSON.stringify(project)],{type:'application/json'}),'mi-proyecto-vinilo.roka');dirty=false;toast('Proyecto guardado con los diseños y sus posiciones.');}catch(e){toast('No se pudo guardar el proyecto. Prueba con menos imágenes.');}
};
$('#loadProject').onclick=()=>$('#projectFile').click();
$('#projectFile').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  const added=[];
  try{
    if(file.size>160*1024*1024)throw new Error('El proyecto supera el límite de 160 MB.');
    const p=JSON.parse(await file.text());
    if(p.format!=='roka-vinilo'||p.version!==1||!ROLL_WIDTHS.includes(p.width)||!Array.isArray(p.assets)||!Array.isArray(p.items)||p.items.length>300||p.assets.length>100||!Number.isFinite(p.length)||p.length<10||p.length>MAX_LENGTH)throw new Error('El proyecto no tiene un formato válido.');
    const mapped=new Map();
    for(const a of p.assets){
      if(typeof a.id!=='string'||mapped.has(a.id)||typeof a.name!=='string'||!/^data:image\/png;base64,/.test(a.data))throw new Error('El proyecto contiene una imagen no válida.');
      const blob=await fetch(a.data).then(r=>r.blob()),c=await readImage(new File([blob],'design.png',{type:'image/png'}));
      const sw=Number.isFinite(a.sourceWidth)&&a.sourceWidth>0?a.sourceWidth:c.width,sh=Number.isFinite(a.sourceHeight)&&a.sourceHeight>0?a.sourceHeight:c.height;
      const registered=registerAsset(c,a.name.slice(0,200),sw,sh);added.push(registered.id);mapped.set(a.id,registered.id);
    }
    const loaded=p.items.map(i=>{
      if(!mapped.has(i.assetId)||![i.x,i.y,i.w,i.h,i.rotation].every(Number.isFinite)||i.w<.1||i.h<.1||![0,90,180,270].includes(i.rotation))throw new Error('El proyecto contiene medidas no válidas.');
      return {id:uid(),assetId:mapped.get(i.assetId),x:i.x,y:i.y,w:i.w,h:i.h,rotation:i.rotation};
    });
    if(validate(loaded,p.length,p.width).outside.length)throw new Error('Hay diseños fuera de los límites del proyecto.');
    remember();setSheetWidth(p.width);items=loaded;length=p.length;selected=items[0]?.id||null;$('#sheetLength').value=length;renderAll();$('#helpDialog').close();toast('Proyecto abierto.');
  }catch(error){added.forEach(id=>assets.delete(id));toast(error.message||'No se pudo abrir el proyecto.');}
  finally{e.target.value='';}
};
window.addEventListener('beforeunload',e=>{if(dirty&&items.length){e.preventDefault();e.returnValue='';}});
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(renderSheet,120);});
renderAll();
// Background removal is transactional: cancelling never changes an asset or history.
let backgroundWorker=null,backgroundTarget=null,backgroundResult=null,backgroundTimeout;
function drawBackgroundPreview(id,source){
  const c=$(id),factor=Math.min(1,600/source.width,600/source.height);
  c.width=Math.max(1,Math.round(source.width*factor));c.height=Math.max(1,Math.round(source.height*factor));
  c.getContext('2d').drawImage(source,0,0,c.width,c.height);
}
function stopBackgroundWorker(){
  clearTimeout(backgroundTimeout);backgroundWorker?.terminate();backgroundWorker=null;
}
function closeBackground(){
  stopBackgroundWorker();backgroundResult=null;backgroundTarget=null;
  $('#backgroundDialog').close();
}
$('#backgroundClose').onclick=$('#backgroundCancel').onclick=closeBackground;
$('#backgroundDialog').addEventListener('cancel',e=>{e.preventDefault();closeBackground();});
$('#removeBackground').onclick=()=>{
  const item=selectedItem();if(!item||busy)return;
  backgroundTarget={itemId:item.id,assetId:item.assetId};backgroundResult=null;
  drawBackgroundPreview('#backgroundBefore',assets.get(item.assetId).canvas);
  const after=$('#backgroundAfter');after.width=1;after.height=1;after.hidden=true;
  $('#backgroundPlaceholder').hidden=false;
  for(const id of ['backgroundProgress','backgroundError','backgroundApply','backgroundReview'])$('#'+id).hidden=true;
  $('#backgroundStart').hidden=false;$('#backgroundStart').disabled=false;
  $('#backgroundDialog').showModal();
};
function backgroundFailure(message){
  stopBackgroundWorker();$('#backgroundProgress').hidden=true;
  $('#backgroundError').textContent=message;$('#backgroundError').hidden=false;
  $('#backgroundStart').hidden=false;$('#backgroundStart').disabled=false;
}
$('#backgroundStart').onclick=()=>{
  if(backgroundWorker||!backgroundTarget)return;
  $('#backgroundError').hidden=true;$('#backgroundProgress').hidden=false;$('#backgroundStart').disabled=true;
  const progress=$('#backgroundProgress progress');progress.removeAttribute('value');
  $('#backgroundStatus').textContent='Preparando la herramienta… Puedes cancelar cuando quieras.';
  try{
    const source=assets.get(backgroundTarget.assetId).canvas;
    // Only the mask is inferred at a bounded size. Original print pixels remain intact.
    const factor=Math.min(1,1536/Math.max(source.width,source.height));
    const input=makeCanvas(Math.max(1,Math.round(source.width*factor)),Math.max(1,Math.round(source.height*factor)));
    input.getContext('2d').drawImage(source,0,0,input.width,input.height);
    const pixels=input.getContext('2d').getImageData(0,0,input.width,input.height);
    backgroundWorker=new Worker(new URL('./background-worker.mjs',import.meta.url),{type:'module'});
    backgroundTimeout=setTimeout(()=>backgroundFailure('Este dispositivo está tardando demasiado. Tu original sigue intacto. Puedes reintentarlo en un ordenador.'),240000);
    backgroundWorker.onerror=()=>backgroundFailure('No se pudo cargar la herramienta. Comprueba tu conexión y vuelve a intentarlo. Tu original sigue intacto.');
    backgroundWorker.onmessage=({data})=>{
      if(data.type==='progress'){
        $('#backgroundStatus').textContent=data.label+(Number.isFinite(data.value)?` · ${data.value}%`:'');
        if(Number.isFinite(data.value))progress.value=data.value;else progress.removeAttribute('value');
      }else if(data.type==='error'){
        console.warn('Background removal:',data.message);
        backgroundFailure('No se pudo completar el recorte en este dispositivo. Comprueba la conexión o prueba en un ordenador. Tu original sigue intacto.');
      }else if(data.type==='result'){
        try{
          if(data.channels!==4)throw new Error('Formato de máscara no válido.');
          const matte=makeCanvas(data.width,data.height);
          matte.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(data.pixels),data.width,data.height),0,0);
          const full=makeCanvas(source.width,source.height),ctx=full.getContext('2d');
          ctx.drawImage(matte,0,0,full.width,full.height);
          const original=source.getContext('2d').getImageData(0,0,source.width,source.height);
          const mask=ctx.getImageData(0,0,full.width,full.height);
          ctx.putImageData(new ImageData(applyAlphaMatte(original.data,mask.data),full.width,full.height),0,0);
          backgroundResult=full;drawBackgroundPreview('#backgroundAfter',full);
          $('#backgroundAfter').hidden=false;$('#backgroundPlaceholder').hidden=true;
          $('#backgroundProgress').hidden=true;$('#backgroundStart').hidden=true;
          $('#backgroundApply').hidden=false;$('#backgroundReview').hidden=false;
          stopBackgroundWorker();
        }catch{backgroundFailure('No se pudo preparar la vista previa. Tu original sigue intacto. Prueba con una imagen más pequeña.');}
      }
    };
    backgroundWorker.postMessage({pixels:pixels.data.buffer,width:input.width,height:input.height},[pixels.data.buffer]);
  }catch{backgroundFailure('Este navegador no pudo iniciar el recorte. Tu original sigue intacto. Prueba con un navegador actualizado.');}
};
$('#backgroundApply').onclick=()=>{
  const item=items.find(i=>i.id===backgroundTarget?.itemId);
  if(!item||!backgroundResult||item.assetId!==backgroundTarget.assetId)return;
  try{
    const original=assets.get(item.assetId);
    const cutout=registerAsset(backgroundResult,original.name+' · sin fondo',original.sourceWidth,original.sourceHeight);
    remember();item.assetId=cutout.id;selected=item.id;
    closeBackground();renderAll();toast('Fondo eliminado. Puedes recuperar el original con Deshacer.');
  }catch(e){$('#backgroundError').textContent=e.message;$('#backgroundError').hidden=false;}
};
