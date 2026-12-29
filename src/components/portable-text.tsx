import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { PortableTextBlock } from 'sanity'

const editorialComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="max-w-[62ch] text-base leading-[1.65] text-ink">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-10 font-serif text-3xl leading-[1.15] tracking-[-0.015em] text-ink first:mt-0">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 font-sans text-xl font-medium leading-[1.35] tracking-[-0.01em] text-ink first:mt-0">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 max-w-[58ch] border-l border-teak pl-5 font-serif text-xl leading-[1.5] text-umber">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="max-w-[62ch] list-disc space-y-2 pl-5 text-base leading-[1.65] text-ink marker:text-teak">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="max-w-[62ch] list-decimal space-y-2 pl-5 text-base leading-[1.65] text-ink marker:font-mono marker:text-xs marker:text-umber">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-medium text-ink">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const href = typeof value?.href === 'string' ? value.href : '#'
      const isExternal = /^https?:\/\//i.test(href)
      return (
        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="text-teak-deep underline decoration-hairline underline-offset-4 transition-colors hover:text-ink hover:decoration-teak"
        >
          {children}
        </a>
      )
    },
  },
}

export function EditorialPortableText({
  value,
  className,
}: {
  value: PortableTextBlock[] | null | undefined
  className?: string
}) {
  if (!value || value.length === 0) return null

  return (
    <div className={className ?? 'space-y-5'}>
      <PortableText
        value={value}
        components={editorialComponents}
        onMissingComponent={false}
      />
    </div>
  )
}
