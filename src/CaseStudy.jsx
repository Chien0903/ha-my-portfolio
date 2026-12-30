import React from 'react'
import {Frame} from './photos'
import {Points} from './AccountProject'

const studies=[null,{
 role:'Social Media Content', org:'TVH Media', name:'TVH Media',
 title:'Snapchat Channel Building & Growth (US Market)',
 meta:'Baby Boo (@baby_boo2027088) · Apr 2025 – Apr 2026',
 context:'When TVH Media expanded into international short-form video, we launched Baby Boo for US viewers on Snapchat Spotlight. I started with a new Creator channel and a goal of getting people to watch, come back and follow without paid promotion.',
 scope:[
 ['Channel Strategy & Trend Research','I studied US humor, audience preferences and viral short-form formats to decide which entertainment themes to focus on.'],
 ['End-to-End Content Production','I curated and edited clips, adjusted the pace and wrote captions and opening hooks to hold attention in the first three seconds.'],
 ['Publishing & Algorithm Optimization','I scheduled daily posts for peak viewing hours in the US and adapted formats as Spotlight recommendations changed.'],
 ['Performance Tracking & Iteration','Each week I compared views, unique viewers, average view rate, watch time, favorites and shares in Snapchat Insights. I used the strongest openings and video structures in subsequent edits.']
 ],
 metrics:[['372.4K+','followers gained organically'],['20M+','average monthly views'],['20.5M','organic views on the top video'],['80.2M+','views in a single month']],
 results:[
 ['Spotlight performance','Other clips drew 1.4M+ and 541K+ views. During the four-week peak, average view rate ranged from 66% to 75%. Spotlight drove 91% to 94% of organic traffic.'],
 ['Peak week','The channel reached 11.2M unique viewers, logged 90.7K hours of watch time, earned 485K favorites and added 23.4K followers in one week.'],
 ['Company recognition','TVH Media awarded me Outstanding Employee – Top Views of the Year.']
 ],
 cards:[
 ['Profile','Channel Profile Snapshot','The official Baby Boo Creator profile with 372.4K followers in the US market.'],
 ['Spotlight','Top Viral Video (20.5M Views)','The highest-performing Spotlight video reached 20.5M organic views.'],
 ['Insights','4-Week Performance Growth Dashboard','Weekly views rose from 14.5M to 15.3M, 22.5M and 27.9M. Average view rate was 66–75%, with 91–94% of organic traffic from Spotlight.']
 ],
 lessons:[
 ['Retention drives distribution','On Baby Boo, the opening seconds mattered most. I used tighter cuts and stronger hooks to aim for an average view rate above 70% and improve organic distribution.'],
 ['Weekly insights guide the next edit','I compared watch time with spikes in favorites and shares to pinpoint which parts of a successful clip I could repeat.'],
 ['Humor travels differently','Creating for US viewers taught me to spot visual cues and jokes that work across languages. I now use that perspective when advising clients on creative briefs.']
 ]
},{
 role:'Graphic Designer',org:'AJC',name:'Nhật ký 2020: Infinity (AJC)',
 title:'Visual Identity & Communication Design',
 meta:'Nhật ký 2020: Infinity · Jul – Oct 2023',
 context:'The Faculty of Economics (Political Economy) at the Academy of Journalism and Communication hosts Nhật ký 2020: Infinity, an annual welcome event for incoming students. Over four months, we needed a recognizable visual identity that could carry students from the first social posts through Moment Day to the Grand Music Night gala concert.',
 scope:[
 ['Visual Identity & Key Visual','I helped shape the visual direction, color palette, typography and main event cover for the campaign.'],
 ['Social Media Content Design','I turned Media & PR briefs into multi-slide posts about student life and promotional graphics for companion activities.'],
 ['Teasers & Milestones','I designed mystery teasers, countdown posts and result announcements in the run-up to Grand Music Night.'],
 ['Cross-Team Collaboration','I worked with content writers and the design team to refine drafts and deliver assets on schedule during the busiest weeks before the concert.']
 ],
 metrics:[['4 months','of coordinated campaign visuals'],['100%','on-time delivery during peak preparation']],
 results:[
 ['One visual identity','The cover, companion activities and concert countdown shared a consistent palette and type system.'],
 ['Student engagement','Mystery teasers and stories about everyday student life encouraged freshmen to share posts and discuss the concert.']
 ],
 cards:[
 ['Event cover','Official Event Cover','The campaign’s key visual and Facebook cover established the look of Nhật ký 2020: Infinity.'],
 ['Teaser','Mystery Teaser Poster','A pre-show poster designed to spark curiosity about Grand Music Night.'],
 ['Student life','Relatable Student Series','A carousel comparing life as a freshman with the experiences of upperclassmen, inviting comments and shares.'],
 ['Moment Day','Companion Activity: Moment Day','A visual guide to the signature activity leading up to the concert.'],
 ],
 lessons:[
 ['Visuals build momentum','A mystery teaser gives students a question to ask. A countdown gives them a date to remember. I learned to plan each visual around the response we wanted at that stage.'],
 ['Consistency builds recognition','Repeating type, colors and layout patterns helped students recognize the event across different social formats.'],
 ['Design experience improves account work','Designing under deadline taught me to plan realistic production timelines, check visual details and give creative teams clearer feedback.']
 ]
},{
 role:'Event Operations',org:'AJC',name:'FPS 2023: Healing Era (AJC)',
 title:'Event Logistics & On-Site Operations',
 meta:'FPS 2023: Healing Era · Organizing Committee · Aug – Nov 2023',
 context:'FPS 2023: Healing Era welcomed hundreds of new students to the main auditorium at the Academy of Journalism and Communication. University Board members, lecturers, media partners and sponsors including ZIM Academy, Edupia and The Cocoon joined the audience. Our operations team handled logistics, stage flow and troubleshooting from setup through the final curtain call.',
 scope:[
 ['Pre-Event Preparation & Logistics','I helped plan the venue, check equipment, set up the stage and auditorium, arrange VIP and sponsor seating and place sponsor materials.'],
 ['On-Site Event Coordination','I coordinated guest and freshman check-in, backstage transitions and live cues between technicians, MCs and performers.'],
 ['Issue Resolution','I watched for bottlenecks and adjusted to schedule changes to keep the audience experience running smoothly.'],
 ['Post-Event Wrap-Up','I oversaw teardown, checked returned equipment against the inventory and reconciled the logistics records.']
 ],
 metrics:[['4 months','of preparation across committee teams'],['0','major operational disruptions during the show']],
 results:[
 ['Full-house execution','I supported the event from setup to teardown in a full auditorium of students, university leaders, sponsors and media partners.'],
 ['Team coordination','Close communication between organizing teams kept the main show on schedule and stage transitions smooth.']
 ],
 lessons:[
 ['Preparation keeps the team calm','Detailed checklists and contingency plans gave us a starting point when a last-minute change affected the show.'],
 ['Real-time communication matters','A clear cue between backstage, technical and front-of-house teams could make the difference between a smooth transition and a visible delay.'],
 ['Live events prepared me for agency work','Coordinating tasks under pressure helped me stay composed, prioritize competing deadlines and solve problems in my work as an Account Executive.']
 ]
}]

function Growth(){
 return <figure className="weekly">
  <figcaption>Weekly Snapchat views <strong>+92% from week 1 to week 4</strong></figcaption>
  {[14.5,15.3,22.5,27.9].map((n,i)=><div key={n}>Week {i+1}<span style={{width:n/27.9*100+'%'}}/><b>{n}M</b></div>)}
 </figure>
}
export const portfolioItems=[['Account Executive','TVH Media'],...studies.slice(1).map(s=>[s.role,s.name])]
function StudentGallery(){
 const dialog=React.useRef(null)
 const start=React.useRef(null)
 const [slide,setSlide]=React.useState(0)
 const [cover,...photos]=window.students
 const move=delta=>setSlide(i=>(i+delta+photos.length)%photos.length)
 return <>
  <button className="frame studentCover" aria-haspopup="dialog" aria-label="View Relatable Student Series" onClick={()=>{setSlide(0);dialog.current.showModal()}}>
   <img src={cover} alt="Relatable Student Series"/>
   <span>View {photos.length} photos ↗</span>
  </button>
  <dialog className="cvViewer studentViewer" ref={dialog} aria-label="Relatable Student Series"
   onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
   onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
   <header><strong>Relatable Student Series</strong>
    <div className="zoomTools">
     <button aria-label="Previous photo" onClick={()=>move(-1)}>‹</button>
     <span aria-live="polite">{slide+1} / {photos.length}</span>
     <button aria-label="Next photo" onClick={()=>move(1)}>›</button>
    </div>
    <button aria-label="Close gallery" onClick={()=>dialog.current.close()}>×</button>
   </header>
   <img src={photos[slide]} alt={'Student life '+(slide+1)}
    onTouchStart={e=>{start.current=e.touches[0].clientX}}
    onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>45)move(dx<0?1:-1)}}/>
  </dialog>
 </>
}
export default function CaseStudy({index}){
 const s=studies[index]
 return <section className="accountCase">
  <header className="caseLabel"><span className="caseNumber">0{index+1}</span><strong>{s.role}</strong><span className="caseCompany">{s.org}</span></header>
  <h2>{s.title}</h2><p className="caseMeta">{s.meta}</p>
  <h3>Context</h3><p>{s.context}</p>
  <h3>Scope of Work (SOW)</h3><Points items={s.scope}/>
  <h3>Key Achievements &amp; Results</h3>
  <div className="caseMetrics">{s.metrics.map(([n,label])=><div key={n}><b>{n}</b>{label}</div>)}</div>
  {index===1&&<Growth/>}
  <Points items={s.results}/>
  <h3>Featured Deliverables{index===3?' & Event Highlights':''}</h3>
  <div className={'showcase group'+index}>{index===3 ? window.fps.map((src,i)=>
   <img key={i} src={src} alt={'FPS 2023: Healing Era – '+(i+1)} style={{width:'100%',borderRadius:10}}/>) : s.cards.map(([label,title,caption],j)=>
   <figure key={title}>{index===2&&j===2?<StudentGallery/>:<Frame id={index+'-'+j} shape={index===1?'phone':index===2&&j!==0?'poster':'land'} label={label}/>}
   <figcaption><strong>{title}</strong>{caption}</figcaption></figure>)}</div>
  {index===1&&<figure style={{margin:0}}>
   <img src={window.annPhoto} alt="Receiving the Outstanding Employee award at TVH Media" style={{display:'block',width:'100%',height:'auto',borderRadius:10}}/>
   <figcaption style={{marginTop:10,textAlign:'center',font:'bold 18px/1.4 Arial, sans-serif',color:'#25487d'}}>TVH Media awarded me Outstanding Employee – Top Views of the Year.</figcaption>
  </figure>}
  <h3>Key Takeaways</h3><Points items={s.lessons}/>
 </section>
}
