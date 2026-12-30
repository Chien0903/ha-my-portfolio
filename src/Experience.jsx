import React from 'react'

const timeline=[
 ['2026',[
  ['May 2026 – Present','TVH MEDIA','Account Executive','account']
 ]],
 ['2025',[
  ['Apr 2025 – Apr 2026','TVH MEDIA','Social Media Content','snapchat','Snapchat Baby Boo']
 ]],
 ['2023 – 2024',[
  ['Jul – Oct 2023 & Aug – Nov 2024','NHẬT KÝ 2020: INFINITY (AJC)','Graphic Designer','design'],
  ['Aug – Nov 2023 & Aug – Nov 2024','FPS 2023: HEALING ERA (AJC)','Event Operations','events','Organizing Committee']
 ]],
 ['2022 – 2023',[
  ['Dec 2022 – Dec 2023','STV CLUB (AJC)','Graphic Designer',null]
 ]]
]

export default function Experience(){
 return <section className="timeline" aria-label="Experience">
  {timeline.map(([year,jobs])=><div className="period" key={year}>
   <div className="year"><span>{year}</span></div>
   <div>{jobs.map(([dates,org,role,slug,note])=>
    <Job key={org} slug={slug}>
     <span className="dates">{dates}</span>
     <div><strong>{org}</strong>{slug==='snapchat'&&<em> (Snapchat <span>Baby Boo</span>)</em>}</div>
     <div className="position">{role}{slug==='events'&&<em> ({note})</em>} {slug&&<span aria-hidden="true">↗</span>}</div>
    </Job>)}</div>
  </div>)}
 </section>
}

function Job({slug,children}){
 return slug?<a className="job" href={'#portfolio/'+slug}>{children}</a>:<div className="job">{children}</div>
}
