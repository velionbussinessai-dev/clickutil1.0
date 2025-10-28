'use client'
import { useEffect, useState } from 'react'
export default function TableOfContents(){
  const [active, setActive] = useState<string>('')
  useEffect(()=>{
    const headings = Array.from(document.querySelectorAll('#post-content h2, #post-content h3')) as HTMLElement[]
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ setActive('#'+(e.target.id||'')) } })
    }, { rootMargin: '0px 0px -70% 0px', threshold: 1.0 })
    headings.forEach(h=>{
      if(!h.id){ h.id = h.textContent?.toLowerCase().replace(/[^a-z0-9]+/g,'-') || '' }
      obs.observe(h)
    })
    return ()=> obs.disconnect()
  }, [])
  const links = Array.from(document.querySelectorAll('#post-content h2, #post-content h3')) as HTMLElement[]
  return (<nav className='toc'><div className='font-semibold mb-2'>Contenido</div><div className='space-y-1'>{links.map((h,i)=>{const href='#'+(h.id||''); return <a key={i} href={href} className={active===href?'active':''}>{h.textContent}</a>})}</div></nav>)
}
