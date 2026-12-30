import Link from 'next/link'
import { Suspense } from 'react'

import { FooterContactColumn } from '@/components/footer-contact-column'
import { getProfile } from '@/sanity/lib/queries'

export async function SiteFooter() {
  const profile = await getProfile()
  const displayName = profile?.fullName || 'Tiara Herlambang'
  const location = profile?.contact?.location || 'South Jakarta, Indonesia'
  const contact = profile?.contact

  return (
    <footer className="border-t border-hairline bg-limestone">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-10 px-6 py-12 md:flex-row md:items-end md:justify-between md:px-12 md:py-16 lg:px-16">
        <div className="space-y-2">
          <p className="font-serif text-xl tracking-[-0.015em] text-ink">
            {displayName}
          </p>
          <p className="spec-label text-umber">{location}</p>
          <p className="pt-2 text-xs text-umber">
            &copy; {displayName} &middot; Interior Design Portfolio
          </p>
        </div>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-12">
          <div className="space-y-2">
            <p className="spec-label text-umber">Index</p>
            <ul className="flex gap-6 text-sm">
              <li>
                <Link
                  href="/projects"
                  className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {contact &&
            (contact.email ||
              contact.phone ||
              contact.instagramUrl ||
              contact.linkedinUrl) && (
              <Suspense fallback={null}>
                <FooterContactColumn>
                  <div className="space-y-2">
                    <p className="spec-label text-umber">Contact</p>
                    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                      {contact.email && (
                        <li>
                          <a
                            href={`mailto:${contact.email}`}
                            className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                          >
                            {contact.email}
                          </a>
                        </li>
                      )}
                      {contact.phone && (
                        <li>
                          <a
                            href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                            className="tabular-nums text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                          >
                            {contact.phone}
                          </a>
                        </li>
                      )}
                      {contact.instagramUrl && (
                        <li>
                          <a
                            href={contact.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                          >
                            Instagram
                          </a>
                        </li>
                      )}
                      {contact.linkedinUrl && (
                        <li>
                          <a
                            href={contact.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teak-deep hover:decoration-teak"
                          >
                            LinkedIn
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                </FooterContactColumn>
              </Suspense>
            )}
        </div>
      </div>
    </footer>
  )
}
