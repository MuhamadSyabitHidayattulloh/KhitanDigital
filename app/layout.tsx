import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Amiri, Fredoka, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
})

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fredoka',
  display: 'swap',
})

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Undangan Walimatul Khitan — Abicandra Raqila Putra',
  description:
    'Undangan Walimatul Khitan Abicandra Raqila Putra, putra Bapak Rino Bayuaji & Ibu Endah Sekar Ningrum. Kamis, 31 Desember 2026, 11.00 s.d. 17.00 WIB di Bubble Bhudde, Kemayoran, Jakarta Pusat.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Undangan Walimatul Khitan — Abicandra Raqila Putra',
    description:
      'Kamis, 31 Desember 2026, 11.00 s.d. 17.00 WIB di Bubble Bhudde, Kemayoran, Jakarta Pusat.',
    type: 'website',
    locale: 'id_ID',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1e64d8',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${fredoka.variable} ${amiri.variable} bg-background scroll-smooth`}
    >
      <body className="min-h-screen antialiased selection:bg-sky-soft selection:text-blue-deep">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
