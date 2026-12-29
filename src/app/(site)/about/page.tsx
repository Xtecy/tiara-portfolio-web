import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { EditorialPortableText } from '@/components/portable-text'
import { buildImageUrl, getImageObjectPosition } from '@/lib/project-labels'
import { getProfile } from '@/sanity/lib/queries'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Practice, spatial methodology, studio experience, and contact details for interior designer Akifah Destiara "Tiara" Herlambang.',
}

export default async function AboutPage() {
  const profile = await getProfile()

  if (!profile) {
    return (
      <div className="mx-auto max-w-[1360px] px-6 py-12 md:px-12 md:py-20 lg:px-16">
        <header className="max-w-3xl">
          <p className="spec-label text-umber">Practice &amp; Biography</p>
          <h1 className="mt-3 font-serif text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
            Akifah Destiara &ldquo;Tiara&rdquo; Herlambang
          </h1>
          <p className="mt-6 max-w-[62ch] text-base leading-[1.65] text-umber md:text-lg">
            Interior designer based in South Jakarta, Indonesia. Grounded in
            warm timber, natural stone, woven textures, and clear 3D
            visualization across residential, retail, workplace, hospitality,
            and bespoke furniture studies.
          </p>
        </header>

        <section className="mt-12 border border-hairline bg-travertine p-8 md:p-12">
          <p className="spec-label text-umber">
            Profile Monograph · Pending Publication
          </p>
          <h2 className="mt-3 font-serif text-2xl leading-[1.2] text-ink md:text-3xl">
            Full biography, experience ledger, and resume will appear here once
            published
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-[1.65] text-umber">
            No profile document is published in Sanity yet. Add and publish the
            Profile singleton in Sanity Studio to display portrait photography,
            chronological studio experience, and downloadable CV.
          </p>
          <div className="mt-8 flex flex-wrap gap-6 border-t border-hairline pt-6">
            <Link
              href="/projects"
              className="spec-label text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep"
            >
              Browse Projects
            </Link>
            <Link
              href="/studio"
              className="spec-label text-umber underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep"
            >
              Open Studio
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const portraitUrl = buildImageUrl(profile.portrait, {
    width: 960,
    height: 1200,
    fit: 'crop',
  })
  const portraitLqip = profile.portrait?.asset?.metadata?.lqip ?? undefined
  const portraitPosition = getImageObjectPosition(profile.portrait)
  const resumeUrl = profile.resumePdf?.asset?.url

  return (
    <div className="mx-auto max-w-[1360px] px-6 py-12 md:px-12 md:py-20 lg:px-16">
      {/* Intro & Portrait */}
      <section className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <p className="spec-label text-umber">Practice &amp; Biography</p>
          <h1 className="mt-3 font-serif text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
            {profile.fullName}
          </h1>
          {profile.headline && (
            <p className="mt-5 max-w-[44ch] font-serif text-2xl leading-[1.25] text-umber md:text-3xl">
              {profile.headline}
            </p>
          )}
          {profile.shortBio && (
            <p className="mt-6 max-w-[62ch] text-base leading-[1.65] text-ink">
              {profile.shortBio}
            </p>
          )}
          {profile.fullBio && profile.fullBio.length > 0 && (
            <div className="mt-8 border-t border-hairline pt-8">
              <EditorialPortableText value={profile.fullBio} />
            </div>
          )}

          {resumeUrl && (
            <div className="mt-10">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="spec-label inline-block border border-ink bg-ink px-6 py-3 text-limestone transition-colors hover:bg-teak"
              >
                Download Resume (PDF)
              </a>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          {portraitUrl && (
            <figure>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-hairline bg-travertine">
                <Image
                  src={portraitUrl}
                  alt={profile.portrait?.alt || `${profile.fullName} portrait`}
                  fill
                  priority
                  placeholder={portraitLqip ? 'blur' : 'empty'}
                  blurDataURL={portraitLqip}
                  sizes="(max-width: 1024px) 100vw, 480px"
                  style={{ objectPosition: portraitPosition }}
                  className="object-cover"
                />
              </div>
              {profile.portrait?.alt && (
                <figcaption className="mt-3 text-xs text-umber">
                  {profile.portrait.alt}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </section>

      {/* Experience */}
      {profile.experience && profile.experience.length > 0 && (
        <section className="mt-20 border-t border-hairline pt-14">
          <h2 className="font-serif text-3xl leading-[1.1] tracking-[-0.015em] text-ink md:text-[2.5rem]">
            Experience &amp; Education
          </h2>
          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {profile.experience.map((item) => (
              <div
                key={item._key}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-3">
                  <p className="spec-label text-umber">
                    {item.period || 'Tenure'}
                  </p>
                </div>
                <div className="md:col-span-4">
                  <p className="text-base font-medium text-ink">{item.role}</p>
                  <p className="mt-1 text-sm text-umber">{item.company}</p>
                </div>
                <div className="space-y-2 md:col-span-5">
                  {item.description && (
                    <p className="text-sm leading-relaxed text-ink">
                      {item.description}
                    </p>
                  )}
                  {item.attributionNote && (
                    <p className="spec-label text-teak-deep">
                      {item.attributionNote}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Services & Tools */}
      {((profile.services && profile.services.length > 0) ||
        (profile.tools && profile.tools.length > 0)) && (
        <section className="mt-20 grid grid-cols-1 gap-12 border-t border-hairline pt-14 md:grid-cols-2">
          {profile.services && profile.services.length > 0 && (
            <div>
              <h2 className="spec-label border-b border-hairline pb-3 text-umber">
                Services &amp; Scope
              </h2>
              <ul className="divide-y divide-hairline">
                {profile.services.map((service) => (
                  <li key={service} className="py-3 text-sm text-ink">
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {profile.tools && profile.tools.length > 0 && (
            <div>
              <h2 className="spec-label border-b border-hairline pb-3 text-umber">
                Tools &amp; Software
              </h2>
              <ul className="divide-y divide-hairline">
                {profile.tools.map((tool) => (
                  <li key={tool} className="py-3 text-sm text-ink">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Contact */}
      {profile.contact &&
        (profile.contact.email ||
          profile.contact.phone ||
          profile.contact.instagramUrl ||
          profile.contact.linkedinUrl ||
          profile.contact.location) && (
          <section className="mt-20 border-t border-hairline bg-travertine p-8 md:p-12">
            <h2 className="font-serif text-3xl leading-[1.1] tracking-[-0.015em] text-ink">
              Inquiries &amp; Contact
            </h2>
            <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {profile.contact.email && (
                <div>
                  <dt className="spec-label text-umber">Email</dt>
                  <dd className="mt-2 text-sm">
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                    >
                      {profile.contact.email}
                    </a>
                  </dd>
                </div>
              )}
              {profile.contact.phone && (
                <div>
                  <dt className="spec-label text-umber">Phone / WhatsApp</dt>
                  <dd className="mt-2 text-sm">
                    <a
                      href={`tel:${profile.contact.phone.replace(/[^+\d]/g, '')}`}
                      className="tabular-nums text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                    >
                      {profile.contact.phone}
                    </a>
                  </dd>
                </div>
              )}
              {profile.contact.location && (
                <div>
                  <dt className="spec-label text-umber">Location</dt>
                  <dd className="mt-2 text-sm text-ink">
                    {profile.contact.location}
                  </dd>
                </div>
              )}
              {(profile.contact.instagramUrl || profile.contact.linkedinUrl) && (
                <div>
                  <dt className="spec-label text-umber">Social</dt>
                  <dd className="mt-2 flex flex-wrap gap-4 text-sm">
                    {profile.contact.instagramUrl && (
                      <a
                        href={profile.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                      >
                        Instagram
                      </a>
                    )}
                    {profile.contact.linkedinUrl && (
                      <a
                        href={profile.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                      >
                        LinkedIn
                      </a>
                    )}
                  </dd>
                </div>
              )}
            </dl>
          </section>
        )}
    </div>
  )
}
