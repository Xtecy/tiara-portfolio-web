import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-limestone font-sans text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-limestone"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" className="flex-1 scroll-mt-14 md:scroll-mt-20">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
