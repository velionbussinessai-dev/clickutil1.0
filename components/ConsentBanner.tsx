'use client'
import { useEffect, useState } from 'react'

declare global {
  interface Window {
    dataLayer: any[]
    // NO declaramos gtag aquí para evitar choques con otras definiciones
  }
}

// Helper seguro: usa gtag si existe; si no, empuja al dataLayer
const sendGtag = (...args: any[]) => {
  if (typeof window === 'undefined') return
  const w = window as any
  if (typeof w.gtag === 'function') {
    w.gtag(...args)
  } else {
    w.dataLayer = w.dataLayer || []
    w.dataLayer.push(args)
  }
}

export default function ConsentBanner(){
  const [open, setOpen] = useState(false)
  const [customize, setCustomize] = useState(false)
  const [prefs, setPrefs] = useState({
    necessary: true,
    analytics: false,
    ads: false,
    personalization: false
  })

  useEffect(()=>{
    if (typeof window === 'undefined') return
    const saved = localStorage.getItem('consent-prefs')
    if(saved){
      const p = JSON.parse(saved)
      setPrefs(p)
      applyConsent(p)
    } else {
      setOpen(true)
    }
  }, [])

  function applyConsent(p: typeof prefs){
    // Consent Mode v2
    sendGtag('consent', 'update', {
      analytics_storage:  p.analytics ? 'granted' : 'denied',
      ad_storage:         p.ads ? 'granted' : 'denied',
      ad_user_data:       p.ads ? 'granted' : 'denied',
      ad_personalization: p.personalization ? 'granted' : 'denied',
    })
    if (typeof window !== 'undefined') {
      localStorage.setItem('consent-prefs', JSON.stringify(p))
    }
  }

  const acceptAll = ()=>{ const p={necessary:true,analytics:true,ads:true,personalization:true}; setPrefs(p); applyConsent(p); setOpen(false) }
  const rejectAll = ()=>{ const p={necessary:true,analytics:false,ads:false,personalization:false}; setPrefs(p); applyConsent(p); setOpen(false) }
  const saveCustom = ()=>{ applyConsent(prefs); setOpen(false) }
  const openManager = (e?:any)=>{ e?.preventDefault(); setCustomize(true); setOpen(true) }

  useEffect(()=>{
    if (typeof document === 'undefined') return
    const el = document.querySelector('[data-manage-cookies]')
    if(!el) return
    el.addEventListener('click', openManager)
    return ()=> el.removeEventListener('click', openManager)
  }, [])

  if(!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center bg-black/50">
      <div className="card max-w-2xl w-[94%]">
        <h3 className="text-xl font-semibold">Tu privacidad</h3>
        <p className="text-slate-400 mt-1">
          Usamos cookies para estadísticas y, con tu permiso, para publicidad (AdSense).
          Puedes aceptarlas, rechazarlas o personalizarlas.
        </p>

        {!customize ? (
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="btn" onClick={acceptAll}>Aceptar todo</button>
            <button className="btn-outline" onClick={rejectAll}>Rechazar</button>
            <button className="btn-outline" onClick={()=>setCustomize(true)}>Personalizar</button>
            <a className="ml-auto underline text-slate-400" href="/privacidad" target="_blank">Más información</a>
          </div>
        ) : (
          <div className="mt-3">
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked readOnly /> Necesarias (siempre activas)
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={prefs.analytics} onChange={e=>setPrefs({...prefs, analytics:e.target.checked})}/>
                Analíticas
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={prefs.ads} onChange={e=>setPrefs({...prefs, ads:e.target.checked})}/>
                Publicidad
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={prefs.personalization} onChange={e=>setPrefs({...prefs, personalization:e.target.checked})}/>
                Personalización
              </label>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="btn" onClick={saveCustom}>Guardar</button>
              <button className="btn-outline" onClick={()=>setCustomize(false)}>Volver</button>
              <a className="ml-auto underline text-slate-400" href="/cookies" target="_blank">Política de cookies</a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
