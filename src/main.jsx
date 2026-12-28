import Contact,{Postmark} from './Contact'
import Education from './Education'
import Skills from './Skills'
import Experience from './Experience'
import {flushSync} from 'react-dom'
import {Frame,Export,Gallery,slots} from './photos'
import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {copy} from './content'
const between=(a,b)=>copy.split(a)[1].split(b)[0].trim(),
brands=between('Selected Brands & Agencies:','2. ABOUT ME'),projects=between('3. PORTFOLIO','4. CONTACT').split(/Project \d: /).slice(1),
email='nguyenthihamy1824@gmail.com'
const headings=['Overview','Key Responsibilities','Key Takeaway','Key Results','How I Built It','What I Designed','What I Did','Education','Tools','Personal Info']
function format(t){return t.trim().split('\n').map(l=>headings.includes(l)||l.includes(' — ')&&!l.includes(':')?'<h3>'+l+'</h3>':'<p>'+l.replace(/^([^:]+): /,'<b>$1</b> · ')+'</p>').join('')}
const introduction=between('Introduction','Work Experience')
function CV(){return <a className="btn" href={window.cvFile} download="Ha-My-CV.pdf">Download CV ↓</a>}
function Home({show}){return <><div className="cover"><div className="print"><Frame id="cover" label="Portrait" shape="portrait"/></div><div><div className="intro">Hello, my name is</div><h1>Nguyen Thi <i>Ha My</i></h1>
<p className="lead">{between('Headline:','Short Intro:')}</p><p className="bio">{between('Short Intro:','Buttons:')}</p>
<div className="buttons"><a className="btn primary" href="#portfolio">View Portfolio ↗</a><CV/></div>
</div></div><footer>✧ <button onClick={()=>show("Selected Brands & Agencies",brands)}>Selected Brands & Agencies ＋</button> ✧</footer></>}
function Introduction(){
 const [text,info]=introduction.split('Personal Info')
 return <section className="introduction">
  {text.trim().split('\n').map((line,i)=><p key={i}>{line.split('**').map((part,j)=>j%2?<strong key={j}>{part}</strong>:part)}</p>)}
  <div className="personalNote" dangerouslySetInnerHTML={{__html:format('Personal Info'+info)}}/>
 </section>
}
const sections=['','/experience','/skills','/education']
function About({path}){
 const index=Math.max(0,sections.indexOf(path.slice(5)))
 return <><header className="aboutHead"><svg className="flight" viewBox="0 0 150 56" aria-hidden="true"><path d="M3 35Q45 52 62 31C87 0 36 9 55 31Q76 52 118 18" stroke="#7196ca" strokeDasharray="4 4" strokeWidth="1.5" fill="none"/><path d="M110 12l35-9-15 29-5-12-8 3 2-6 19-11-21 9Z" fill="#537eb9"/></svg><h2>About <i>me</i></h2><Postmark/></header>
 <div className="tabs">{['Introduction','Experience','Skills','Education & Tools'].map((t,i)=>
 <button key={t} className={index===i?'on':''} onClick={()=>{location.hash="about"+sections[i]}}>{t}</button>)}</div>
 <div key={index} className="profile">{index===0&&<Frame id="about" label="About me" shape="portrait"/>}{index===0?<Introduction/>:index===1?<Experience/>:index===2?<Skills/>:<Education/>}</div></>
}
const slugs=['account','snapchat','design','events']
function projectDetails(path){
 const i=slugs.indexOf(path.split('/')[1])
 if(!path.startsWith('portfolio/')||i<0)return null
 const [title,...lines]=projects[i].split('\n')
 return [title.replace(' -Snapchat',' · Snapchat'),lines.join('\n'),i]
}
function Portfolio(){
 const items=['Account Executive|TVH Media','Organic Channel Growth|Snapchat · Baby Boo','Visual Design|Nhật Ký 20 & STV Club','Event Logistics|FPS Freshmen Welcome']
 return <><h2>Selected <i>work</i></h2><div className="cards">{items.map((item,i)=>{
 const [name,client]=item.split('|')
 return <div key={name} className="card"><Frame id={i+"-0"} label={slots[i][0]} shape="thumb"/><button className="row" onClick={()=>{location.hash='portfolio/'+slugs[i]}}><small>0{i+1}</small>
 <div><strong>{name}</strong><br/>{client}</div><span>↗</span></button></div>
 })}</div></>
}
function Details({data,close}){
 const ref=useRef(null)
 useEffect(()=>{ref.current.showModal()},[])
 function dismiss(){
  const el=ref.current
  if(el.classList.contains('leaving'))return
  el.classList.add('leaving')
  const end=()=>{if(el.open)el.close()}
  const exit=el.getAnimations?.().find(a=>a.animationName==='dialogOut')
  if(exit)exit.finished.then(end,end)
  else end()
 }
 return <dialog ref={ref} onCancel={e=>{e.preventDefault();dismiss()}} onClose={close}><button className="close" aria-label="Close" onClick={dismiss}>×</button>
 <section><h2>{data[0]}</h2>{data[2]!=null&&<Gallery index={data[2]}/>}<div dangerouslySetInnerHTML={{__html:format(data[1])}}/></section></dialog>
}
function Welcome(){
 return <div className="welcome">
 <div className="ornament" aria-hidden="true"><span>✧</span></div>
 <h1 aria-label="Portfolio"><span>P</span>ortfolio</h1>
 <p className="signature">Nguyen Thi Ha My</p>
 <a className="btn primary" href="#home">Explore my portfolio　↗</a>
 </div>
}
const pages={home:Home,about:About,portfolio:Portfolio,contact:Contact}
const route=()=>Object.hasOwn(pages,location.hash.slice(1).split('/')[0])?location.hash.slice(1):'welcome'
function HeaderOptions({styleId,choose}){
 function select(value){
  const url=new URL(location.href)
  url.searchParams.set('header',value)
  history.replaceState(history.state,'',url)
  choose(value)
 }
 return <div className="headerOptions" role="group" aria-label="Chọn mẫu header">
  {[1,2].map(n=><button key={n} onClick={()=>select(n)} aria-pressed={styleId===n}>Mẫu {n}</button>)}
 </div>
}
const preview=new URLSearchParams(location.search).get('header')
function App(){
 const [styleId,choose]=useState(preview==='2'?2:1)
 const [path,setPage]=useState(route)
 const page=path.split('/')[0]
 const opening=useRef(page==="welcome")
 const [details,set]=useState(()=>projectDetails(route()))
 function close(){
  if(projectDetails(path))location.replace('#portfolio')
  else set(null)
 }
 useEffect(()=>{
  let current=route(), target=current, frame=0, swapped=false
  const layer=document.querySelector('.tide')
  const paths=layer.querySelectorAll('path')
  function update(){
   opening.current=false
   current=target
   flushSync(()=>{setPage(current);set(projectDetails(current))})
  }
  function stop(){
   cancelAnimationFrame(frame)
   frame=0
   layer.hidden=true
   document.querySelector('main').inert=false
  }
  function change(){
   target=route()
   if(current.split('/')[0]===target.split('/')[0]||matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden||document.querySelector('dialog[open]')){
    stop()
    update()
    return
   }
   if(frame&&!swapped)return
   if(current===target)return
   stop()
   swapped=false
   layer.hidden=false
   document.querySelector('main').inert=true
   const start=performance.now()
   const duration=current==='welcome'?800:600
   function draw(now){
    const t=Math.min(1,Math.max(0,(now-start)/duration))
    // Move a curved edge up the screen, switching pages under the opaque fill.
    const opening=t>=.46
    const u=opening?(t-.46)/.54:t/.46
    const y=101-102*(.5-.5*Math.cos(Math.PI*u))
    const bend=Math.sin(Math.PI*u)
    paths.forEach((path,i)=>{
     const v=y+(opening?1:-1)*(2-i)*4*bend
     const d=18*bend*(opening?-1:1)
     const edge=opening?-2:102
     path.setAttribute('d',`M0 ${edge} V${v} C32 ${v-d*1.6} 67 ${v+d} 100 ${v} V${edge}Z`)
    })
    if(opening&&!swapped){swapped=true;update()}
    if(t<1)frame=requestAnimationFrame(draw)
    else stop()
   }
   draw(start)
  }
  window.addEventListener('hashchange',change)
  return ()=>{stop();window.removeEventListener('hashchange',change)}
 },[])
 const Page=pages[page]||Welcome
 return <><nav data-style={styleId} className="siteNav" aria-label="Main">
  <a className="brandLink" href="#welcome" aria-label="Ha My — Back to cover" title="Back to cover">✧<span>Ha My</span></a>
  <div className="siteLinks">{Object.keys(pages).map((key,i)=><a key={key} href={'#'+key} aria-current={key===page?'page':undefined} className={key===page?'on':''}>{['Home','About me','Portfolio','Contact'][i]}</a>)}</div>
  <div className="navActions"><Export/><a className="navCV" href={window.cvFile} download="Ha-My-CV.pdf" title="Download CV" aria-label="Download CV">
   <span>Download CV</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>
  </a></div>
 </nav>
 {preview&&<HeaderOptions styleId={styleId} choose={choose}/>}
 <main className={opening.current?"opening":""}><article key={page} className={page}><Page email={email} path={path} show={(...args)=>set(args)}/></article></main>
 <div className="tide" hidden aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none">
 <path fill="#fffcef"/><path fill="#91b5e4"/><path fill="#d6e5fa"/>
 </svg></div>
 {details&&<Details data={details} close={close}/>}</>
}
createRoot(document.getElementById('root')).render(<App/>)






