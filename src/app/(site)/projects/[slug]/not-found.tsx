import Link from 'next/link'

export default function ProjectNotFound() {
  return (
    <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-12 md:py-28 lg:px-16">
      <div className="max-w-2xl border border-hairline bg-travertine p-8 md:p-12">
        <p className="spec-label text-umber">404 · Plate Not Found</p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.1] tracking-[-0.015em] text-ink md:text-5xl">
          This project monograph could not be located
        </h1>
        <p className="mt-4 text-base leading-[1.65] text-umber">
          The requested project may have been moved, unpublished, or the URL may
          contain a typo.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 border-t border-hairline pt-6">
          <Link
            href="/projects"
            className="spec-label border border-ink bg-ink px-6 py-3 text-limestone transition-colors hover:bg-teak"
          >
            Browse Projects
          </Link>
          <Link
            href="/"
            className="spec-label border border-ink px-6 py-3 text-ink transition-colors hover:border-teak hover:text-teak-deep"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  )
}
