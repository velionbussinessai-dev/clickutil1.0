'use client'
import { useEffect, useState } from 'react'
export default function PayModal(){
  const [open, setOpen] = useState(false)
  const mensual = process.env.NEXT_PUBLIC_STRIPE_LINK_MENSUAL || '#'
  const anual   = process.env.NEXT_PUBLIC_STRIPE_LINK_ANUAL || '#'
  useEffect(()=>{
    const on = (e:Event)=>{ e.preventDefault(); setOpen(true) }
    const t = document.querySelectorAll('[data-open-subscribe]')
    t.forEach(el => el.addEventListener('click', on))
    return ()=> t.forEach(el => el.removeEventListener('click', on))
  }, [])
  if(!open) return null
  return (
    <div className="fixed inset-0 z-[120] bg-black/50 flex items-center justify-center">
      <div className="card w-[95%] max-w-lg">
        <h3 className="text-xl font-semibold">Suscripción ClickÚtil</h3>
        <p className="text-slate-400 mt-1">Acceso a artículos premium, plantillas y actualizaciones.</p>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <a className="btn w-full" href={mensual} target="_blank" rel="noreferrer">Mensual 3€</a>
          <a className="btn-outline w-full" href={anual} target="_blank" rel="noreferrer">Anual 29€</a>
        </div>
        <button className="btn-outline mt-4 w-full" onClick={()=>setOpen(false)}>Cerrar</button>
      </div>
    </div>
  )
}
