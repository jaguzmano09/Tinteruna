import Link from 'next/link'
import { webBrand } from '@/lib/web-brand'

export default function Wordmark({
  href
}: {
  href: '/' | '/login' | '/biblioteca'
}) {
  return (
    <Link
      href={href}
      className="wordmark inline-flex w-fit items-center gap-2 rounded-sm text-cloth"
    >
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <path fill="currentColor" d="M8 15c9-3 17-2 24 3 7-5 15-6 24-3v34c-9-3-17-2-24 3-7-5-15-6-24-3V15Z" />
        <path fill="none" stroke="var(--brand-paper)" strokeWidth="2" d="M32 18v34M12 19c7-2 12-1 17 2m6 0c5-3 10-4 17-2" />
        <path fill="none" stroke="var(--brand-gilt)" strokeWidth="3.5" strokeLinecap="round" d="M21 10c-6 8-1 11 6 14 8 4 9 9 4 15-3 4-3 7 1 10" />
        <path fill="var(--brand-gilt)" d="M44 6c-4 1-5 4-3 7 1 1 3 2 4 2-1 2-1 4 0 6 3-2 4-5 2-8 3-1 4-3 4-6-3 0-5 1-7 3-1-2-1-3 0-4Z" />
      </svg>
      <span className="font-display text-2xl font-semibold tracking-tight">
        {webBrand.name}
      </span>
    </Link>
  )
}
