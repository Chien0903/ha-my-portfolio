import React from 'react'
import openai from './openai.svg'

const tools = ['Canva','CapCut','Photoshop','ChatGPT','Claude','Google Docs','Google Sheets','Google Slides','Word','Excel']

function DocumentIcon({index}){
 const color=['#4285f4','#20a464','#f8b600','#2166b9','#107c41'][index]
 return <svg viewBox="0 0 48 48">
  <path fill={color} d="M9 2H30L42 14V44Q42 46 40 46H9Q6 46 6 43V5Q6 2 9 2"/>
  <path fill="#fff" opacity=".52" d="M30 2V14H42Z"/>
  <g fill="none" stroke="#fff" strokeWidth="2.4">
   {index===0&&<path d="M14 22H34 M14 28H34 M14 34H28"/>}
   {index===1&&<path d="M14 20H34V35H14Z M14 25H34 M14 30H34 M22 20V35"/>}
   {index===2&&<rect x="14" y="21" width="20" height="13" strokeWidth="3"/>}
   {index>2&&<path d="M14 30H34 M14 35H34"/>}
  </g>
  {index>2&&<><rect x="4" y="9" width="21" height="17" rx="1" fill="white"/><text x="14.5" y="22.5" fill={color} textAnchor="middle" fontSize="15" fontWeight="bold">{index===3?'W':'X'}</text></>}
 </svg>
}

function Icon({i}){
 if(i>=5)return <DocumentIcon index={i-5}/>
 if(i===0)return <span className="canva">Canva</span>
 if(i===1)return <svg viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" fill="white" stroke="#132035" rx="10"/><path d="M40 10L9 30V35H33V30L9 15V12H33V17L40 13M9 15L40 37" stroke="#111" strokeWidth="3.4" strokeLinejoin="round" fill="none"/></svg>
 if(i===2)return <span className="ps">Ps</span>
 if(i===3)return <img src={openai} alt=""/>
 return <svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#d97757" rx="11"/>{Array.from({length:13},(_,j)=><path key={j} d={'M22 24L22.5 '+(j%3===0?5:8)+' L25 6L26 24Z'} fill="white" transform={'rotate('+j*360/13+' 24 24)'}/> )}</svg>
}
export default function Education(){
 return <section className="education">
  <div className="eduPanel"><div className="degree">
  <header><h3>Education</h3><span>2024–2027</span></header>
  <p><strong>Academy of Journalism and Communication (AJC) x Middlesex University</strong></p>
  <p>BA (Hons) Advertising, Public Relations &amp; Branding</p>
  </div>
  <div className="toolPanel">
  <h3>Tools</h3>
  <ul>{tools.map((name,i)=><li key={name} title={name}><div aria-hidden="true"><Icon i={i}/></div>{name}</li>)}</ul>
  </div>
 </div></section>
}

