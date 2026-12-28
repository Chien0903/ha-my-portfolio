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
const about=[between('Introduction','Work Experience'),null,null, 'Education\n'+between('Education','3. PORTFOLIO')]
function CV(){return <a className="btn" href={window.cvFile} download="Ha-My-CV.pdf">Download CV ↓</a>}
function Home({show}){return <><div className="cover"><div className="print"><Frame id="cover" label="Portrait" shape="portrait"/></div><div><div className="intro">Hello, my name is</div><h1>Nguyen Thi <i>Ha My</i></h1>
<p className="lead">{between('Headline:','Short Intro:')}</p><p className="bio">{between('Short Intro:','Buttons:')}</p>
<div className="buttons"><a className="btn primary" href="#portfolio">View Portfolio ↗</a><CV/></div>
</div></div><footer>✧ <button onClick={()=>show("Selected Brands & Agencies",brands)}>Selected Brands & Agencies ＋</button> ✧</footer></>}
function Contact(){function send(e){e.preventDefault();let f=e.target;location.href='mailto:'+email+'?subject=Portfolio%20inquiry&body='+encodeURIComponent(f.message.value+'\n\n'+f.sender.value+'\n'+f.address.value)}
return <><h2>Let’s <i>connect</i></h2><div className="contact"><section><p className="lead">{between('Sub-text:','Direct Info:')}</p><a href={"mailto:"+email}><b>{email}</b></a><p>Cau Giay, Hanoi</p><br/><CV/></section><form onSubmit={send}><label>Your Name<input required name="sender"/></label><label>Email Address<input type="email" required name="address"/></label><label>Message<textarea rows="3" required name="message"></textarea></label><button className="btn primary">Send Message ↗</button><p>Opens your email app to review and send.</p></form></div></>}

function Introduction(){
 const [text,info]=about[0].split('Personal Info')
 return <section className="introduction">
  {text.trim().split('\n').map((line,i)=><p key={i}>{line.split('**').map((part,j)=>j%2?<strong key={j}>{part}</strong>:part)}</p>)}
  <div dangerouslySetInnerHTML={{__html:format('Personal Info'+info)}}/>
 </section>
}
const sections=['','/experience','/skills','/education']
function About({path}){
 const index=Math.max(0,sections.indexOf(path.slice(5)))
 return <><h2>About <i>me</i></h2>
 <div className="tabs">{['Introduction','Experience','Skills','Education & Tools'].map((t,i)=>
 <button key={t} className={index===i?'on':''} onClick={()=>{location.hash="about"+sections[i]}}>{t}</button>)}</div>
 <div key={index} className="profile">{index===0&&<Frame id="about" label="About me" shape="portrait"/>}{index===0?<Introduction/>:index===1?<Experience/>:index===2?<Skills/>:<section dangerouslySetInnerHTML={{__html:format(about[index])}}/>}</div></>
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
function App(){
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
 return <><nav>{page!=='welcome'&&<a className="backCover" href="#welcome" aria-label="Back to cover" title="Back to cover">✧</a>}{Object.keys(pages).map((key,i)=><a key={key} href={'#'+key} className={key===page?'on':''}>{['Home','About me','Portfolio','Contact'][i]}</a>)}<Export/></nav>
 <main className={opening.current?"opening":""}><article key={page} className={page}><Page path={path} show={(...args)=>set(args)}/></article></main>
 <div className="tide" hidden aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none">
 <path fill="#fffcef"/><path fill="#91b5e4"/><path fill="#d6e5fa"/>
 </svg></div>
 {details&&<Details data={details} close={close}/>}</>
}
createRoot(document.getElementById('root')).render(<App/>)




