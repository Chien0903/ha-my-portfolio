import React from 'react'

const facebook = 'ngxhmy'
const phone = '0813317678'

export default function Contact({email}){
 return <div className="contactLayout">
  <div className="seal">
   <h2 aria-label="Contact information">
    <svg viewBox="0 0 300 300" aria-hidden="true">
     <defs><path id="ring" d="M150 150m-121 0a121 121 0 1 1 242 0a121 121 0 1 1 -242 0"/></defs>
     <text><textPath href="#ring" textLength="754" lengthAdjust="spacing">CONTACT ✧ INFORMATION ✧ </textPath></text>
    </svg>
   </h2>
   <p>Let’s<br/><i>connect</i></p>
  </div>
  <div className="contactList">
   <a className="contactCard" href={'https://www.facebook.com/'+facebook} target="_blank" rel="noopener noreferrer">
    <strong>Profile</strong><span><b className="fb">f</b>Facebook</span><span aria-hidden="true">↗</span>
   </a>
   <div className="contactCard">
    <strong>Phone / Zalo</strong>
    <span className="phoneLinks"><a href={'tel:+84'+phone.slice(1)}>{phone}</a><a href={'https://zalo.me/'+phone} target="_blank" rel="noopener noreferrer">Zalo ↗</a></span>
   </div>
   <a className="contactCard" href={'mailto:'+email}><strong>Email</strong><span>{email}</span><span aria-hidden="true">↗</span></a>
  </div>
 </div>
}
