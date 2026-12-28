import React from 'react'

const timeline=[
 ['2026',[
  ['Jun 2026 – Present','TVH MEDIA','Account Executive','account']
 ]],
 ['2025',[
  ['Jun 2025 – May 2026','TVH MEDIA','Social Media Content','snapchat','Snapchat Baby Boo']
 ]],
 ['2023 – 2024',[
  ['Aug – Nov 2023 & Aug – Nov 2024','NHẬT KÝ 20 (AJC)','Graphic Designer','design'],
  ['Aug – Nov 2023 & Aug – Nov 2024','FPS FRESHMEN WELCOME (AJC)','Event Operations','events','Organizing Committee']
 ]],
 ['2022 – 2023',[
  ['Dec 2022 – Dec 2023','STV CLUB (AJC)','Graphic Designer','design']
 ]]
]

export default function Experience(){
 return <section className="timeline" aria-label="Experience">
  {timeline.map(([year,jobs])=><div className="period" key={year}>
   <div className="year"><span>{year}</span></div>
   <div>{jobs.map(([dates,org,role,slug,note])=>
    <a className="job" key={org} href={'#portfolio/'+slug}>
     <span className="dates">{dates}</span>
     <div><strong>{org}</strong>{slug==='snapchat'&&<em> (Snapchat <span>Baby Boo</span>)</em>}</div>
     <div className="position">{role}{slug==='events'&&<em> ({note})</em>} <span aria-hidden="true">↗</span></div>
    </a>)}</div>
  </div>)}
 </section>
}
