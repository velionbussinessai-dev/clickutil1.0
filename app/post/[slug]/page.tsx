import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost } from '@/lib/posts'
import AdSlot from '@/components/AdSlot'
import TableOfContents from '@/components/TableOfContents'
import ArticleMeta from '@/components/ArticleMeta'
import RelatedPosts from '@/components/RelatedPosts'
import AuthorBox from '@/components/AuthorBox'

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) return notFound()

  return (
    <main className="container mt-6">
      <Link className="text-slate-400" href="/#articulos">← Volver</Link>
      <article className="mt-2 grid grid-cols-12 gap-6">
        <aside className="hidden lg:block col-span-3">
          <div className="card" style={{ position: 'sticky', top: '5rem' }}>
            <TableOfContents />
          </div>
        </aside>
        <div className="col-span-12 lg:col-span-9">
          <img src={post.hero} alt={post.title} width={1600} height={360} loading="lazy" className="w-full max-h-[360px] object-cover rounded-2xl" />
          <h1 className="text-3xl font-bold mt-4">{post.title}</h1>
          <div className="mt-2">
            <ArticleMeta date={post.date} readMins={post.mins} />
          </div>
          <div id="post-content" className="prose prose-invert max-w-none mt-4" dangerouslySetInnerHTML={{ __html: post.html }} />
          <AdSlot className="my-6" />
          <AuthorBox />
          <RelatedPosts slug={post.slug} cat={post.cat} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": post.title,
              "description": post.desc,
              "datePublished": post.date,
              "dateModified": post.date,
              "author": [{ "@type": "Person", "name": "Redacción ClickÚtil" }],
              "publisher": { "@type": "Organization", "name": "ClickÚtil", "logo": { "@type": "ImageObject", "url": "/clickutil-icon-advanced.svg" } },
              "image": post.hero
            }) }}
          />
        </div>
      </article>
    </main>
  )
}
