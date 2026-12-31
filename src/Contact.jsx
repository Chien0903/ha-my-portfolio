import React from 'react'

const facebook = 'ngxhmy'
export const phone = '0813317678'

export function Postmark(){
 return <svg className="postmark" viewBox="0 0 200 94" aria-hidden="true">
  <g transform="rotate(8 150 45)">
   <rect x="118" y="7" width="67" height="79" fill="#b7d4fa" stroke="#b7d4fa" strokeWidth="6" strokeDasharray="4 4"/>
   <rect x="122" y="11" width="59" height="71" fill="#628ac6" stroke="#fffdf6" strokeWidth="2"/>
   <path fill="#fffdf6" d="M128 42l47-20-13 39-10-11-6 6 1-10 21-19-25 16z"/>
   <text x="152" y="74" fill="white" fontSize="9" textAnchor="middle" letterSpacing="2">VIETNAM</text>
  </g>
  <g stroke="#345fa4" fill="none" opacity=".82" strokeWidth="1.5">
   {[0,7,14,21].map(y=><path key={y} transform={'translate(0 '+y+')'} d="M4 39q15 -8 30 0t30 0m68 0q13 -7 26 0"/>)}
   <circle cx="98" cy="48" r="35"/><circle cx="98" cy="48" r="30"/>
  </g>
  <g transform="rotate(-12 98 48)" fill="#345fa4" textAnchor="middle">
   <text x="98" y="41" fontSize="11" letterSpacing="1.4">HANOI</text>
   <text x="98" y="64" fontSize="9" letterSpacing="2">VN</text>
   <path d="M72 47h52m-52 6h52" stroke="#345fa4"/>
  </g>
 </svg>
}
function ChannelIcon({type}){
 return <svg className="channelIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
 {type==='profile'?<><circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/></>:type==='phone'?<path d="M6 3h3l2 5-3 2q2 4 6 6l2-3 5 2v3q0 3-3 3C10 21 3 14 3 6q0-3 3-3Z"/>:
 <g stroke="none">
  <path fill="#4285f4" d="M1 9l5 3.75V21H3a2 2 0 0 1-2-2Z"/>
  <path fill="#34a853" d="M23 9l-5 3.75V21h3a2 2 0 0 0 2-2Z"/>
  <path fill="#ea4335" d="M6 5l6 4.5L18 5v7.75l-6 4.5-6-4.5Z"/>
  <path fill="#c5221f" d="M1 9V6a2.5 2.5 0 0 1 4-1.75L6 5v7.75Z"/>
  <path fill="#fbbc04" d="M23 9V6a2.5 2.5 0 0 0-4-1.75L18 5v7.75Z"/>
 </g>}
 </svg>
}

export default function Contact({email}){
 return <>
 <div className="contactLayout">
  <div className="seal">
   <h2 aria-label="Contact information">
    <svg viewBox="0 0 300 300" aria-hidden="true">
     <defs><path id="ring" d="M150 150m-121 0a121 121 0 1 1 242 0a121 121 0 1 1 -242 0"/></defs>
     <text><textPath href="#ring" textLength="754" lengthAdjust="spacing">CONTACT ✧ INFORMATION ✧ </textPath></text>
    </svg>
   </h2>
   <p>Let’s<br/>connect</p>
  </div>
  <div className="contactList">
   <div className="contactCard">
    <ChannelIcon type="profile"/><strong>Profiles</strong>
    <div className="socialLinks">
     <a href="https://www.linkedin.com/in/th%E1%BB%8B-h%C3%A0-my-nguy%E1%BB%85n-70a988412/" target="_blank" rel="noopener noreferrer"><b aria-hidden="true">in</b>LinkedIn ↗</a>
     <a href={'https://www.facebook.com/'+facebook} target="_blank" rel="noopener noreferrer"><b className="fb" aria-hidden="true">f</b>Facebook ↗</a>
    </div>
   </div>
   <div className="contactCard">
    <ChannelIcon type="phone"/><strong>Phone / Zalo</strong>
    <span className="phoneLinks"><a href={'tel:+84'+phone.slice(1)}>{phone}</a><a href={'https://zalo.me/'+phone} target="_blank" rel="noopener noreferrer">Zalo ↗</a></span>
   </div>
   <a className="contactCard" href={'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(email)} target="_blank" rel="noopener noreferrer">
    <ChannelIcon type="gmail"/><strong>Gmail</strong><span>{email}</span><span aria-hidden="true">↗</span>
   </a>
  </div>
 </div></>
}

