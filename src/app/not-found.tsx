import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-limestone px-6 py-20 text-ink">
      <div className="w-full max-w-xl border border-hairline bg-travertine p-8 md:p-12">
        <p className="spec-label text-umber">404 · Page Not Found</p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.1] tracking-[-0.015em] text-ink">
          The requested page does not exist
        </h1>
        <p className="mt-4 text-base leading-[1.65] text-umber">
          Return to the portfolio index to explore published interior design
          projects and practice details.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 border-t border-hairline pt-6">
          <Link
            href="/"
            className="spec-label border border-ink bg-ink px-6 py-3 text-limestone transition-colors hover:bg-teak"
          >
            Return Home
          </Link>
          <Link
            href="/projects"
            className="spec-label border border-ink px-6 py-3 text-ink transition-colors hover:border-teak hover:text-teak-deep"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  )
}
