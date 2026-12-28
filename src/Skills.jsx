import React from 'react'

const groups = [
  ['Account & Commercial', [
    'Client Servicing', 'Proposals & Quotations',
    'Contract Management', 'Campaign Coordination',
    'Timeline Tracking', 'AR & Payment Follow-up',
    'Sales & Revenue Reporting', 'Document Control'
  ]],
  ['Social & Creative', [
    'Organic Channel Growth', 'Short-Form Content (Snapchat/TikTok)',
    'Trend Analysis', 'Algorithm Optimization',
    'Multi-Channel Seeding', 'Visual Design',
    'Event Operations', 'Cross-Team Collaboration'
  ]]
]

export default function Skills(){
  return <div className="skillGroups">
    {groups.map(([title,skills])=><section key={title}>
      <h3>{title}</h3>
      <ul>{skills.map(skill=><li key={skill}>{skill}</li>)}</ul>
    </section>)}
  </div>
}
