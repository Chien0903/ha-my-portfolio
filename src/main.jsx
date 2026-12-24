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
const about=[between('Introduction','Work Experience'),between('Work Experience','Skills'),between('Skills','Education'), 'Education\n'+between('Education','3. PORTFOLIO')]
function CV(){return <a className="btn" href={window.cvFile} download="Ha-My-CV.pdf">Download CV ↓</a>}
function Home({show}){return <><div className="cover"><div className="print"><Frame id="cover" label="Portrait" shape="portrait"/></div><div><div className="intro">Hello, my name is</div><h1>Nguyen Thi <i>Ha My</i></h1>
<p className="lead">{between('Headline:','Short Intro:')}</p><p className="bio">{between('Short Intro:','Buttons:')}</p>
<div className="buttons"><a className="btn primary" href="#portfolio">View Portfolio ↗</a><CV/></div>
</div></div><footer>✧ <button onClick={()=>show("Selected Brands & Agencies",brands)}>Selected Brands & Agencies ＋</button> ✧</footer></>}
function Contact(){function send(e){e.preventDefault();let f=e.target;location.href='mailto:'+email+'?subject=Portfolio%20inquiry&body='+encodeURIComponent(f.message.value+'\n\n'+f.sender.value+'\n'+f.address.value)}
return <><h2>Let’s <i>connect</i></h2><div className="contact"><section><p className="lead">{between('Sub-text:','Direct Info:')}</p><a href={"mailto:"+email}><b>{email}</b></a><p>Cau Giay, Hanoi</p><br/><CV/></section><form onSubmit={send}><label>Your Name<input required name="sender"/></label><label>Email Address<input type="email" required name="address"/></label><label>Message<textarea rows="3" required name="message"></textarea></label><button className="btn primary">Send Message ↗</button><p>Opens your email app to review and send.</p></form></div></>}

function About(){
 const [index,set]=useState(0)
 return <><h2>About <i>me</i></h2>
 <div className="tabs">{['Introduction','Experience','Skills','Education & Tools'].map((t,i)=>
 <button key={t} className={index===i?'on':''} onClick={()=>set(i)}>{t}</button>)}</div>
 <div key={index} className="profile">{index===0&&<Frame id="about" label="About me" shape="portrait"/>}<section dangerouslySetInnerHTML={{__html:format(about[index])}}/></div></>
}
function Portfolio({show}){
 const items=['Account Executive|TVH Media','Organic Channel Growth|Snapchat · Baby Boo','Visual Design|Nhật Ký 20 & STV Club','Event Logistics|FPS Freshmen Welcome']
 return <><h2>Selected <i>work</i></h2><div className="cards">{items.map((item,i)=>{
 const [name,client]=item.split('|')
 function project(){let [title,...lines]=projects[i].split('\n');show(title.replace(' -Snapchat',' · Snapchat'),lines.join('\n'),i)}
 return <div key={name} className="card"><Frame id={i+"-0"} label={slots[i][0]} shape="thumb"/><button className="row" onClick={project}><small>0{i+1}</small>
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
 <div className="ornament" aria-hidden="true">✧</div>
 <p className="greeting">Welcome to my</p>
 <h1 aria-label="Portfolio"><span>P</span>ortfolio</h1>
 <p className="signature">Nguyen Thi Ha My</p>
 <p className="role">Account Executive · TVH Media</p>
 <a className="btn primary" href="#home">Explore my portfolio　↗</a>
 </div>
}
const pages={home:Home,about:About,portfolio:Portfolio,contact:Contact}
const route=()=>Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'welcome'
function App(){
 const [page,setPage]=useState(route)
 const [details,set]=useState(null)
 useEffect(()=>{
  let current=route(), active
  const order=['welcome',...Object.keys(pages)]
  function change(){
   const next=route()
   const update=()=>{setPage(next);set(null)}
   const backwards=order.indexOf(next)<order.indexOf(current)
   current=next
   if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches||document.querySelector('dialog[open]')){
    update()
    return
   }
   active?.skipTransition()
   document.documentElement.classList.toggle('reverse',backwards)
   active=document.startViewTransition(()=>flushSync(update))
  }
  window.addEventListener('hashchange',change)
  return ()=>window.removeEventListener('hashchange',change)
 },[])
 const Page=pages[page]||Welcome
 return <><nav>{page!=='welcome'&&<a className="backCover" href="#welcome" aria-label="Back to cover" title="Back to cover">✧</a>}{Object.keys(pages).map((key,i)=><a key={key} href={'#'+key} className={key===page?'on':''}>{['Home','About me','Portfolio','Contact'][i]}</a>)}<Export/></nav>
 <main><article key={page} className={page}><Page show={(...args)=>set(args)}/></article></main>
 {details&&<Details data={details} close={()=>set(null)}/>}</>
}
createRoot(document.getElementById('root')).render(<App/>)


