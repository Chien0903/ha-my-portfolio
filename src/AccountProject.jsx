import React from 'react'

const sheet = 'https://docs.google.com/spreadsheets/d/1jWuYEIEMyLLUdTYGHqCq3SjoZAb6e94N5MO9pClx_GU/'
function ReportViewer(){
 const dialog = React.useRef(null)
 const [active,setActive] = React.useState(false)
 return <>
  <button className="viewReport" aria-haspopup="dialog" onClick={()=>{
   setActive(true)
   dialog.current.showModal()
  }}>View Report</button>
  <dialog className="cvViewer reportViewer" ref={dialog} aria-label="Work Report"
   onClose={()=>setActive(false)} onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
   <header>
    <strong>Work Report</strong>
    <a href={sheet+'edit?gid=0#gid=0'} target="_blank" rel="noopener noreferrer">Open in Google Sheets ↗</a>
    <button aria-label="Close report" onClick={()=>dialog.current.close()}>×</button>
   </header>
   {active&&<iframe title="Report Công Việc" src={sheet+'preview?gid=0'} referrerPolicy="no-referrer"/>}
  </dialog>
 </>
}
const scope = [
 ['Client Servicing & Briefing', 'I receive briefs from clients and agencies, recommend a mix of channels and platforms, and turn campaign requirements into clear production briefs.'],
 ['Commercial & Documentation', 'I prepare rate cards, quotations, Statements of Work (SOW) and contracts. I track deliverables, invoices and client payments.'],
 ['Campaign Execution & QC', 'I coordinate schedules with writers, editors and on-camera talent. I review scripts and final assets against brand guidelines and platform policies.'],
 ['Reporting & Issue Resolution', 'I deliver post-campaign reports, coordinate client revisions and handle urgent changes to the publishing schedule.']
]
const lessons = [
 ['Clarity upfront prevents rework', 'A precise internal brief helps the team understand what the client expects, reduces revision rounds and protects tight publishing deadlines.'],
 ['Proactive communication builds trust', 'Raising platform restrictions, scope changes and urgent deadlines early gives clients time to make decisions and helps build lasting partnerships.'],
 ['Systematic tracking enables scale', 'With 70–85+ deliverables each month, I need to keep rate cards, SOWs, deadlines and payment records up to date so the team can track every commitment.']
]
export function Points({items}){
 return <ul>{items.map(([title,text])=><li key={title}><strong>{title}</strong> {text}</li>)}</ul>
}
export default function AccountProject(){
 return <section className="accountCase">
  <header className="caseLabel">
   <span className="caseNumber">01</span>
   <strong>Account Executive</strong>
   <span className="caseCompany">TVH Media</span>
  </header>
  <h2>Multi-Platform Social Media Campaign Management</h2>
  <p className="caseMeta">May 2026 &ndash; Present</p>
  <h3>Context</h3>
  <p>TVH Media operates a network of high-reach channels including <strong>Tuyền Văn Hóa, TVH News, TVH Xã Hội and Bóng Đá</strong> across Facebook, TikTok and YouTube. Brands and agencies need to reach audiences on several platforms at short notice.</p>
  <p>As the main contact between clients and production teams, I keep the message consistent, protect brand safety and make sure content goes live on time.</p>
  <h3>Scope of Work (SOW)</h3>
  <Points items={scope}/>
  <ReportViewer/>
  <h3>Key Achievements &amp; Results</h3>
  <div className="caseMetrics">
   <div><b>70–85+</b>social deliverables per month</div>
   <div><b>230+</b>posts and videos published in Q4 2026</div>
  </div>
  <p>I managed delivery across Facebook, TikTok and YouTube, maintaining a consistent publishing schedule and client satisfaction across TVH Media’s core network.</p>
  <h4>Selected clients</h4>
  <div className="clientLogos">
   {['Vingroup','VinFuture','Vinpearl','VinFast','Sun Group','Viettel','Vietnam Airlines','Vietjet Air','Honda','Omoda & Jaecoo','Thế Giới Di Động','FPT Long Châu','VNVC','VTC Media','Vietlott','Neptune'].map((name,i)=>
    <div key={name}>{window.clientIcons[i]&&<img src={window.clientIcons[i]} alt=""/>}{name}</div>)}
  </div>
  <p>I managed campaigns for Vingroup (VinFuture, Vinpearl, VinFast), Sun Group, Viettel, Vietnam Airlines, Vietjet Air, Honda, Omoda &amp; Jaecoo, Thế Giới Di Động, FPT Long Châu, VNVC, VTC Media, Vietlott and Neptune.</p>
  <h3>Key Takeaways</h3>
  <Points items={lessons}/>
 </section>
}
