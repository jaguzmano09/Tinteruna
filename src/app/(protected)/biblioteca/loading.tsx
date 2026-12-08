import { Skeleton } from '@/components/ui/skeleton'

export default function BibliotecaLoading() {
  return (
    <main className="site-width library-workspace" aria-busy="true">
      <div role="status" className="border-b border-rule pb-5">
        <h1 className="font-display text-3xl text-cloth">Abriendo tu biblioteca…</h1>
        <p className="mt-2 text-sm text-ink/75">Tus libros y recuerdos están llegando.</p>
      </div>
      <div aria-hidden="true" className="grid gap-5 py-7 sm:grid-cols-2">
        <Skeleton className="h-36 rounded-md" />
        <Skeleton className="h-36 rounded-md" />
      </div>
      <div aria-hidden="true" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Skeleton className="aspect-[2/3]" />
        <Skeleton className="aspect-[2/3]" />
        <Skeleton className="hidden aspect-[2/3] sm:block" />
        <Skeleton className="hidden aspect-[2/3] sm:block" />
      </div>
    </main>
  )
}
