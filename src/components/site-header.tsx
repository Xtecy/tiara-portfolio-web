'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Suspense, useState } from 'react'

const NAV_ITEMS = [
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
] as const

function DesktopNav({ activePath }: { activePath: string | null }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="hidden items-center gap-8 sm:flex"
    >
      {NAV_ITEMS.map((item) => {
        const active =
          activePath !== null &&
          (activePath === item.href || activePath.startsWith(`${item.href}/`))
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={`border-b py-1 text-sm transition-colors ${
              active
                ? 'border-teak font-medium text-ink'
                : 'border-transparent text-umber hover:text-ink'
            }`}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

function SiteHeaderInteractive() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-6 md:h-20 md:px-12 lg:px-16">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="font-serif text-xl tracking-[-0.015em] text-ink transition-colors hover:text-teak-deep md:text-2xl"
        >
          Tiara Herlambang
        </Link>

        <DesktopNav activePath={pathname} />

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-site-nav"
          className="spec-label border border-hairline px-3 py-2 text-ink transition-colors hover:border-ink sm:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-site-nav"
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-limestone px-6 py-4 sm:hidden"
        >
          <ul className="divide-y divide-hairline">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`block py-3 text-base transition-colors ${
                      active ? 'font-medium text-teak-deep' : 'text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </>
  )
}

function SiteHeaderFallback() {
  return (
    <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-6 md:h-20 md:px-12 lg:px-16">
      <Link
        href="/"
        className="font-serif text-xl tracking-[-0.015em] text-ink transition-colors hover:text-teak md:text-2xl"
      >
        Tiara Herlambang
      </Link>
      <DesktopNav activePath={null} />
      <span className="spec-label border border-hairline px-3 py-2 text-ink sm:hidden">
        Menu
      </span>
    </div>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-limestone">
      <Suspense fallback={<SiteHeaderFallback />}>
        <SiteHeaderInteractive />
      </Suspense>
    </header>
  )
}
