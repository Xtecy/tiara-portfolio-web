import Image from 'next/image'
import Link from 'next/link'

import { ProjectPlate } from '@/components/project-plate'
import { buildImageUrl, getImageObjectPosition } from '@/lib/project-labels'
import {
  getAllProjects,
  getFeaturedProjects,
  getProfile,
} from '@/sanity/lib/queries'

const FALLBACK_SERVICES = [
  'Residential & Commercial Interior Design',
  'Spatial Planning & AutoCAD Documentation',
  '3D Visualization & Lighting Studies',
  'Custom Furniture & Material Specification',
] as const

const FALLBACK_TOOLS = [
  'SketchUp',
  'AutoCAD',
  'Enscape',
  'D5 Render',
  'Adobe Photoshop',
] as const

export default async function HomePage() {
  const [profile, featuredProjects, allProjects] = await Promise.all([
    getProfile(),
    getFeaturedProjects(),
    getAllProjects(),
  ])

  const displayName = profile?.fullName || 'Tiara Herlambang'
  const headline =
    profile?.headline ||
    'Interior architecture grounded in warm timber, natural stone, and disciplined daylight'
  const shortBio =
    profile?.shortBio ||
    'Interior designer based in South Jakarta, Indonesia. Working across residential, retail, workplace, hospitality, and bespoke furniture studies from spatial concept to 3D visualization.'
  const location = profile?.contact?.location || 'South Jakarta, Indonesia'

  const selectedWorks =
    featuredProjects.length > 0 ? featuredProjects : allProjects.slice(0, 4)

  const portraitUrl = buildImageUrl(profile?.portrait, {
    width: 960,
    height: 1200,
    fit: 'crop',
  })
  const portraitLqip = profile?.portrait?.asset?.metadata?.lqip ?? undefined
  const portraitPos = getImageObjectPosition(profile?.portrait)

  const services =
    profile?.services && profile.services.length > 0
      ? profile.services
      : [...FALLBACK_SERVICES]
  const tools =
    profile?.tools && profile.tools.length > 0
      ? profile.tools
      : [...FALLBACK_TOOLS]

  return (
    <div>
      {/* Editorial Hero */}
      <section className="mx-auto max-w-[1360px] px-6 pb-16 pt-12 md:px-12 md:pb-24 md:pt-20 lg:px-16 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="spec-label text-umber">
              Interior Design Monograph · {location}
            </p>
            <h1 className="mt-5 font-serif text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.5rem]">
              {headline}
            </h1>
            <p className="mt-6 max-w-[62ch] text-base leading-[1.65] text-umber md:text-lg">
              {shortBio}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="spec-label inline-block border border-ink bg-ink px-6 py-3 text-limestone transition-colors hover:bg-teak"
              >
                View Projects
              </Link>
              <Link
                href="/about"
                className="spec-label inline-block border border-ink bg-transparent px-6 py-3 text-ink transition-colors hover:border-teak hover:text-teak-deep"
              >
                Practice &amp; Bio
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4">
            {portraitUrl ? (
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-hairline bg-travertine">
                <Image
                  src={portraitUrl}
                  alt={profile?.portrait?.alt || `${displayName} portrait`}
                  fill
                  priority
                  placeholder={portraitLqip ? 'blur' : 'empty'}
                  blurDataURL={portraitLqip}
                  sizes="(max-width: 1024px) 100vw, 400px"
                  style={{ objectPosition: portraitPos }}
                  className="object-cover"
                />
              </div>
            ) : (
              <aside className="border border-hairline bg-travertine p-6 md:p-8">
                <p className="spec-label text-umber">Edition Index</p>
                <dl className="mt-5 divide-y divide-hairline border-t border-hairline">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="spec-label text-umber">Designer</dt>
                    <dd className="text-right text-sm text-ink">
                      {displayName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="spec-label text-umber">Base</dt>
                    <dd className="text-right text-sm text-ink">{location}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="spec-label text-umber">Published</dt>
                    <dd className="spec-label text-right text-ink">
                      {String(allProjects.length).padStart(2, '0')} Works
                    </dd>
                  </div>
                </dl>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section className="border-t border-hairline">
        <div className="mx-auto max-w-[1360px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline pb-6">
            <div>
              <h2 className="font-serif text-3xl leading-[1.1] tracking-[-0.015em] text-ink md:text-[2.5rem]">
                Selected Works
              </h2>
            </div>
            <Link
              href="/projects"
              className="spec-label text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
            >
              All Projects ({allProjects.length})
            </Link>
          </div>

          {selectedWorks.length === 0 ? (
            <div className="mt-10 border border-hairline bg-travertine p-8 md:p-12">
              <p className="spec-label text-umber">
                Curatorial Notice · 00 Works Published
              </p>
              <h3 className="mt-3 font-serif text-2xl leading-[1.2] text-ink md:text-3xl">
                Selected interior projects are awaiting publication
              </h3>
              <p className="mt-4 max-w-[62ch] text-base leading-[1.65] text-umber">
                No project documents have been published to the portfolio
                dataset yet. Once projects are added and published in Sanity
                Studio, featured plates will appear here automatically.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 border-t border-hairline pt-6">
                <Link
                  href="/about"
                  className="spec-label text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep"
                >
                  View Practice &amp; Capabilities
                </Link>
                <Link
                  href="/studio"
                  className="spec-label text-umber underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep"
                >
                  Open Studio
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-10 space-y-14 md:space-y-20">
              {selectedWorks[0] && (
                <ProjectPlate
                  project={selectedWorks[0]}
                  index={0}
                  variant="lead"
                  priority
                />
              )}
              {selectedWorks.length > 1 && (
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-y-16">
                  {selectedWorks.slice(1).map((project, idx) => (
                    <ProjectPlate
                      key={project._id}
                      project={project}
                      index={idx + 1}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Practice & Capabilities */}
      <section className="border-t border-hairline bg-travertine">
        <div className="mx-auto max-w-[1360px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="spec-label text-umber">Practice</p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.015em] text-ink md:text-[2.5rem]">
                From spatial concept to technical drawing and light
              </h2>
              <p className="mt-5 max-w-[52ch] text-base leading-[1.65] text-umber">
                Every commission and studio study balances tactile material
                honesty—teak, oak, woven cane, limestone—with clear 2D CAD
                documentation and photoreal 3D visualization.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 text-sm">
                <Link
                  href="/projects"
                  className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                >
                  Browse Full Index
                </Link>
                <Link
                  href="/about"
                  className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                >
                  Biography &amp; Contact
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-7">
              <div>
                <h3 className="spec-label border-b border-hairline pb-3 text-umber">
                  Disciplines
                </h3>
                <ul className="divide-y divide-hairline">
                  {services.map((service) => (
                    <li key={service} className="py-3 text-sm text-ink">
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="spec-label border-b border-hairline pb-3 text-umber">
                  Workflow &amp; Software
                </h3>
                <ul className="divide-y divide-hairline">
                  {tools.map((tool) => (
                    <li key={tool} className="py-3 text-sm text-ink">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
