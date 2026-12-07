import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Wordmark from '@/components/ui/Wordmark'
import LegalLinks from '@/components/privacy/LegalLinks'

type Scene = 'login' | 'register' | 'mail' | 'petals' | 'journal'

const SCENES: Record<Scene, { image: string; copy: string; note: string }> = {
  login: {
    image: '/brand/scene-login.webp',
    copy: 'Lo que leíste encuentra el camino de vuelta.',
    note: 'Tu biblioteca te espera.'
  },
  register: {
    image: '/brand/scene-register.webp',
    copy: 'Toda biblioteca empieza por una página.',
    note: 'Hazle un lugar a tu próxima historia.'
  },
  mail: {
    image: '/brand/scene-mail.webp',
    copy: 'Hay mensajes que encuentran su cauce.',
    note: 'Revisa tu correo para seguir.'
  },
  petals: {
    image: '/brand/scene-petals.webp',
    copy: 'A veces, volver a empezar trae flores nuevas.',
    note: 'Tu siguiente página ya está cerca.'
  },
  journal: {
    image: '/brand/scene-journal.webp',
    copy: 'Una página puede guardar más de una historia.',
    note: 'Continúa a tu propio ritmo.'
  }
}

export default function AuthShell({
  children,
  scene = 'login'
}: {
  children: React.ReactNode
  scene?: Scene
}) {
  const illustration = SCENES[scene]
  return (
    <main className="auth-layout">
      <aside className="auth-art" aria-label="Una escena de Tinteruna">
        <Image
          src={illustration.image}
          fill
          preload
          sizes="(min-width: 1000px) 50vw, 100vw"
          alt=""
        />
        <div className="auth-art-copy">
          <p className="max-w-md font-display text-3xl leading-tight sm:text-5xl">
            {illustration.copy}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-paper/90 sm:mt-5">
            {illustration.note}
          </p>
        </div>
      </aside>
      <div className="auth-form-side">
        <header className="flex flex-wrap items-center justify-between gap-3 px-6 py-6 sm:px-10">
          <Wordmark href="/" />
          <Link
            href="/"
            className="editorial-link inline-flex min-h-11 items-center gap-2 text-xs"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> Volver al inicio
          </Link>
        </header>
        <div className="auth-form-body">
          {children}
          <footer className="mt-8">
            <LegalLinks />
          </footer>
        </div>
      </div>
    </main>
  )
}
