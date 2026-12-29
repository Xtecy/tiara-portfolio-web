import type { Metadata } from 'next'
import {
  Fragment_Mono,
  Hanken_Grotesk,
  Instrument_Serif,
} from 'next/font/google'
import './globals.css'

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const hankenGrotesk = Hanken_Grotesk({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-hanken-grotesk',
  display: 'swap',
})

const fragmentMono = Fragment_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-fragment-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Tiara Herlambang — Interior Design Portfolio',
    template: '%s — Tiara Herlambang',
  },
  description:
    'Interior design portfolio of Akifah Destiara "Tiara" Herlambang — residential, retail, workplace, hospitality, and bespoke furniture studies from Jakarta, Indonesia.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${hankenGrotesk.variable} ${fragmentMono.variable} h-full antialiased`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  )
}
