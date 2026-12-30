import React from 'react'

const paper='#fffdf3'
function Letter(){
 return <g transform="rotate(-10 80 80)">
  <path fill="var(--mid)" d="M25 65 80 24l55 41v60H25Z"/>
  <rect x="42" y="36" width="76" height="72" rx="3" fill={paper}/>
  <path d="M55 52h26m-26 9h48m-48 9h37"/>
  <path fill="var(--light)" d="M25 65 80 99l55-34v60H25Z"/>
  <path fill={paper} d="m25 125 55-40 55 40Z"/>
  <circle cx="80" cy="91" r="13" fill="currentColor"/>
  <path fill={paper} stroke="none" d="m80 81 2 8 8 2-8 2-2 8-2-8-8-2 8-2Z"/>
 </g>
}
function Social(){
 return <g>
  <g transform="rotate(10 80 80)">
   <rect x="46" y="21" width="68" height="118" rx="12" fill="var(--mid)"/>
   <rect x="51" y="25" width="58" height="108" rx="9" fill={paper}/>
   <path d="M72 32h16M72 127h16"/>
   <rect x="57" y="42" width="46" height="48" rx="5" fill="var(--light)"/>
   <path d="m75 56 16 10-16 10Z" fill="currentColor"/>
   <path d="M60 102h35m-35 8h25"/>
  </g>
  <g transform="rotate(-9 115 95)">
   <rect x="88" y="81" width="58" height="39" rx="7" fill="var(--mid)"/>
   <path stroke={paper} strokeWidth="4" d="m98 109 12-12 9 6 16-14m-10 0h10v10"/>
  </g>
  <path fill="#ffafae" d="M33 78C-4 49 25 35 33 50c13-17 35 1 0 28Z"/>
 </g>
}
function Design(){
 return <g transform="rotate(-10 80 80)">
  <rect x="33" y="31" width="87" height="105" rx="4" fill="var(--mid)"/>
  <rect x="39" y="24" width="87" height="105" rx="4" fill={paper}/>
  <path d="M50 37h65M50 44h37"/>
  <g transform="translate(82 79)">
   {Array.from({length:8},(_,j)=><ellipse key={j} rx="9" ry="19" cy="-13" fill="var(--mid)" transform={'rotate('+j*45+')'}/>)}
   <circle r="11" fill="#ffdc88"/>
  </g>
  <path d="M50 118h35m6 0h22"/>
  <g transform="rotate(35 113 86)">
   <path d="M107 39h13v81l-6 15-7-15Z" fill="#ffcc9c"/>
   <path d="M107 120h13m-13-71h13m-7 1v69"/>
  </g>
 </g>
}
function Stage(){
 return <g transform="rotate(-9 80 80)">
  <path d="M17 45h126v15q-15 8 0 16v15H17V76q15-8 0-16Z" fill="var(--mid)" transform="rotate(-12 80 68)"/>
  <path d="M16 58h128v20a10 10 0 0 0 0 20v20H16V98a10 10 0 0 0 0-20Z" fill={paper}/>
  <path d="M109 60v56" strokeDasharray="3 4"/>
  <path d="M118 70v35m5-35v35m7-35v35" strokeWidth="3"/>
  <path d="m64 66 6 15 17 1-13 11 4 16-14-9-14 9 4-16-13-11 17-1Z" fill="#ffce70"/>
  <path d="M35 72h8m-10 31h9m46-31h8m-8 31h8"/>
 </g>
}
const designs=[Letter,Social,Design,Stage]
export default function Stamp({index}){
 const Icon=designs[index]
 return <svg className="stampArt" viewBox="0 0 160 160" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
  <rect x="4" y="4" width="152" height="152" rx="3" strokeWidth="1"/>
  <circle cx="80" cy="80" r="62" fill="var(--mid)" opacity=".3" stroke="none"/>
  <Icon/>
  <path d="m24 19 2 7 7 2-7 2-2 7-2-7-7-2 7-2Zm111 103 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill={paper} strokeWidth="1.5"/>
 </svg>
}
