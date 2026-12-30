import React,{useEffect,useRef,useState} from 'react'

export default function CVViewer({onClose}){
 const ref=useRef(null)
 const [zoom,setZoom]=useState(100)
 useEffect(()=>{
  const modal=ref.current
  modal.showModal()
  return ()=>modal.close()
 },[])
 return <dialog className="cvViewer" ref={ref} onClose={onClose} aria-label="Nguyễn Thị Hà My — CV"
  onClick={e=>{if(e.target===ref.current)ref.current.close()}}>
  <header>
   <strong className="profileName">Nguyễn Thị Hà My</strong>
   <div className="zoomTools">
    <button aria-label="Zoom out" disabled={zoom===100} onClick={()=>setZoom(zoom-25)}>−</button>
    <button aria-label="Fit to width" onClick={()=>setZoom(100)}>{zoom}%</button>
    <button aria-label="Zoom in" disabled={zoom===300} onClick={()=>setZoom(zoom+25)}>+</button>
   </div>
   <a download="CV NGUYỄN THỊ HÀ MY.pdf" href={window.cvFile}>Download PDF ↓</a>
   <button aria-label="Close CV" onClick={()=>ref.current.close()}>×</button>
  </header>
  <div className="cvPaper" tabIndex={0}>
   <img src={window.cvPreview} alt="Nguyễn Thị Hà My — Account Executive CV" style={{width:zoom+'%'}}/>
  </div>
 </dialog>
}
