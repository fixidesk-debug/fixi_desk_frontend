import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from "@/components/providers/theme-provider"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FixiDesk - AI-Powered Helpdesk Automation Platform',
  description: 'FixiDesk is an AI-powered helpdesk automation platform that enables businesses to handle support, sales, and customer engagement with zero manual effort. Streamline conversations, campaigns, CRM, and analytics.',
  keywords: [
    'helpdesk automation',
    'AI customer support',
    'business automation',
    'customer engagement',
    'support tickets',
    'live chat',
    'CRM',
    'analytics'
  ],
  authors: [{ name: 'FixiDesk Team' }],
  creator: 'FixiDesk',
  publisher: 'FixiDesk',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://fixidesk.com',
    title: 'FixiDesk - AI-Powered Helpdesk Automation Platform',
    description: 'AI-powered helpdesk automation platform that enables businesses to handle support, sales, and customer engagement with zero manual effort.',
    siteName: 'FixiDesk',
    images: [
      {
        url: '/fixidesk-og.png',
        width: 1200,
        height: 630,
        alt: 'FixiDesk - AI-Powered Helpdesk Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FixiDesk - AI-Powered Helpdesk Automation Platform',
    description: 'AI-powered helpdesk automation platform that enables businesses to handle support, sales, and customer engagement with zero manual effort.',
    creator: '@fixidesk',
    images: ['/fixidesk-og.png'],
  },
  icons: {
    icon: '/fixidesk-favicon.ico',
    shortcut: '/fixidesk-favicon.ico',
    apple: '/fixidesk-favicon.ico',
  },
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
