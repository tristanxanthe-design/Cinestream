import type { Metadata } from 'next'
import './globals.css'
import { WatchlistProvider } from '@/context/WatchlistContext'
import { ProgressProvider } from '@/context/ProgressContext'
import { ListsProvider } from '@/context/ListsContext'
import { Sidebar } from '@/components/Sidebar'
import { MobileNav } from '@/components/MobileNav'
import { LayoutTransition } from '@/components/LayoutTransition'

export const metadata: Metadata = {
  title: 'CineStream',
  description: 'Your local streaming experience',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800&family=Playfair+Display:wght@700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="flex min-h-screen" style={{ background: '#0c0c14', color: 'white', fontFamily: 'Outfit, sans-serif' }}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:rounded-[10px] focus:text-white focus:text-sm focus:font-medium"
          style={{ background: '#e50914' }}
        >
          Skip to content
        </a>
        <WatchlistProvider>
          <ProgressProvider>
            <ListsProvider>
              <Sidebar />
              <main id="main-content" className="flex-1 min-w-0 md:ml-12 lg:ml-[220px] min-h-screen overflow-x-hidden pb-20 md:pb-0">
                <LayoutTransition>{children}</LayoutTransition>
              </main>
              <MobileNav />
            </ListsProvider>
          </ProgressProvider>
        </WatchlistProvider>
      </body>
    </html>
  )
}
