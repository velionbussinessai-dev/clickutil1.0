import Link from 'next/link'
import { getPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'
import AdSlot from '@/components/AdSlot'

export default function Home(){
  const posts = getPosts()
  return (
    <main className="container mt-6">
      <section className="grid grid-cols-12 gap-6">
        <div className="card col-span-12 lg:col-span-7">
          <h1 className="text-4xl lg:text-5xl font-bold mb-2">ClickÚtil — Guías, atajos y plantillas</h1>
          <p className="text-slate-400">Trucos, tutoriales y comparativas de apps. Sin ruido.</p>
          <div className="mt-4 flex gap-2 flex-wrap">
            <a className="btn" href="#articulos">Ver artículos</a>
            <a className="btn-outline" href="#" data-open-subscribe>Suscribirme</a>
          </div>
        </div>
        <div className="card col-span-12 lg:col-span-5">
          <h2 className="text-xl font-semibold mb-2">Guía destacada</h2>
          <p className="text-slate-400">Cómo optimizar imágenes para web sin perder calidad.</p>
          <Link className="btn mt-3 inline-block" href="/post/imagenes-web-optimizar-rapido">Leer ahora</Link>
        </div>
      </section>

      <div className="mt-6" id="articulos">
        <h2 className="text-xl font-semibold mb-2">Artículos recientes</h2>
        <div className="grid grid-cols-12 gap-4">
          {posts.map(p => <PostCard key={p.slug} p={p} />)}
          <AdSlot className="col-span-12" />
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "ClickÚtil",
          "url": "https://clickutil.eu",
          "logo": "/clickutil-icon-advanced.svg",
          "sameAs": []
        }) }}
      />
    </main>
  )
}
