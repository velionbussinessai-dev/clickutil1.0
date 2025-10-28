import './globals.css'
import type { Metadata } from 'next'
import ConsentBanner from '@/components/ConsentBanner'
import PayModal from '@/components/PayModal'

export const metadata: Metadata = {
  title: 'ClickÚtil — Guías y plantillas',
  description: 'Guías prácticas, atajos y plantillas para trabajar mejor.',
  openGraph: { title: 'ClickÚtil', description: 'Guías y plantillas', url: 'https://clickutil.eu' },
  twitter: { card: 'summary_large_image', images: ['/clickutil-og-cover-1200x630.svg'] },
  icons: { icon: '/clickutil-icon-advanced.svg' }
}

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="es">
      <body>
        <header className="site">
          <div className="container flex items-center gap-6 h-14">
            <a href="/" className="flex items-center gap-2">
              <img src="/clickutil-icon-advanced.svg" alt="ClickÚtil" className="w-6 h-6" />
              <span className="font-semibold">ClickÚtil</span>
            </a>
            <nav className="nav flex gap-4 ml-auto">
              <a href="/#articulos">Artículos</a>
              <a href="/sobre-nosotros">Sobre nosotros</a>
              <a href="/contacto">Contacto</a>
              <a href="/privacidad">Privacidad</a>
              <a href="/terminos">Términos</a>
              <a href="/cookies">Cookies</a>
              <a href="#" data-open-subscribe className="btn btn-sm">Suscribirme</a>
            </nav>
          </div>
        </header>

        {children}

        <footer className="container mt-12 mb-10 text-slate-400">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-6">
              <div className="font-semibold text-slate-300">ClickÚtil</div>
              <div className="text-sm">Guías y plantillas para trabajar mejor.</div>
              <div className="text-sm mt-2">Contacto: <a className="underline" href="mailto:soporte@clickutil.eu">soporte@clickutil.eu</a></div>
            </div>
            <div className="col-span-12 md:col-span-6 flex flex-wrap gap-4 md:justify-end">
              <a href="/sobre-nosotros">Sobre nosotros</a>
              <a href="/contacto">Contacto</a>
              <a href="/privacidad">Privacidad</a>
              <a href="/terminos">Términos</a>
              <a href="/cookies">Cookies</a>
              <a data-manage-cookies className="underline" href="#">Gestionar cookies</a>
            </div>
          </div>
        </footer>

        <ConsentBanner />
        <PayModal />
      </body>
    </html>
  )
}
