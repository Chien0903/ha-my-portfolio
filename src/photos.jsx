import React,{useSyncExternalStore,useRef} from 'react'
const published=!!window.portfolioPhotos
const photos={cover:window.homePortrait,about:window.aboutPortrait,...window.portfolioPhotos}
const key='hamy-frames-v1'
if(!published)try{Object.assign(photos,JSON.parse(localStorage.getItem(key)))}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify({...photos,about:photos.about===window.aboutPortrait?undefined:photos.about,cover:photos.cover===window.homePortrait?undefined:photos.cover}))}
 catch{alert('Bộ nhớ trình duyệt đã đầy hoặc bị chặn. Hãy tải bản HTML trước khi đóng trang.')}
}
export function Export(){
 if(published)return null
 function download(){
 const html='<!doctype html><html lang="en">'+document.head.outerHTML+'<body><div id="root"></div><script>window.portfolioPhotos='+JSON.stringify({...photos,about:photos.about===window.aboutPortrait?undefined:photos.about,cover:photos.cover===window.homePortrait?undefined:photos.cover}).replaceAll('<','\\u003c')+'</script>'+document.querySelector('#bundle').outerHTML+'</body></html>'
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}))
 a.download='Ha-My-Portfolio.html'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 return <button className="export" onClick={download} title="Tải website kèm ảnh và CV, ẩn các nút chỉnh sửa">↓ HTML</button>
}
const listeners=new Set()
function subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn)}
export function Frame({id,label,shape='land',children}){
 const input=useRef(null)
 const defaultPhoto={'2-0':window.eventCover,'2-1':window.mysteryTeaser,'2-3':window.momentDay,'1-0':window.babyBoo,'1-1':window.spotlight,'1-2':window.babyInsights}[id]
 const url=useSyncExternalStore(subscribe,()=>photos[id]===undefined ? defaultPhoto : photos[id])
 function update(value){photos[id]=value??null;listeners.forEach(fn=>fn());save()}
 async function choose(e){
 const file=e.target.files[0]
 e.target.value=''
 if(!file)return
 try{
 const img=await createImageBitmap(file)
 const canvas=document.createElement('canvas')
 const ratio=Math.min(1,1350/Math.max(img.width,img.height))
 canvas.width=Math.max(1,Math.round(img.width*ratio))
 canvas.height=Math.max(1,Math.round(img.height*ratio))
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
 ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close()
 update(canvas.toDataURL('image/jpeg',.84))
 }catch{alert('Không đọc được ảnh. Hãy chọn ảnh JPG, PNG hoặc WebP.')}
 }

 return <div className={'frame '+shape+(id==='2-0'?' eventCover':'')} style={id==='2-1' && url ? {aspectRatio:'1 / 1'} : undefined}>
 {url?<img src={url} alt={label}/>:children||<div className="sky"><span>{!published&&'＋ '}{label}</span></div>}
 {!published&&<><input hidden ref={input} type="file" accept="image/jpeg,image/png,image/webp" onChange={choose}/>
 <button className="pick" aria-label={'Choose '+label} title={'Chọn ảnh · '+label} onClick={()=>input.current.click()}/>
 {url&&<button className="remove" aria-label={'Remove '+label} onClick={()=>update(undefined)}>×</button>}</>}
 </div>
}
export const slots=[['Campaign','Production','Report'],['Profile','Story','Insights'],['Event cover'],['Stage']]
export function Gallery({index}){
 return <div className={'gallery g'+index}>{slots[index].map((label,j)=><Frame key={label} id={index+'-'+j} label={label} shape={index===1?'phone':index===2?'poster':'land'}/>)}</div>
}

