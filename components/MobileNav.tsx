'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { Home, Film, Tv, Search, Bookmark } from 'lucide-react'
import { useIsActive } from '@/components/Sidebar'

const ITEMS = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Movies', href: '/browse/movies', icon: Film },
  { label: 'TV', href: '/browse/tv', icon: Tv },
  { label: 'Search', href: '/search', icon: Search },
  { label: 'Watchlist', href: '/watchlist', icon: Bookmark },
]

function Tab({ item }: { item: (typeof ITEMS)[number] }) {
  const active = useIsActive(item.href)
  const Icon = item.icon
  return (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      className={`flex flex-1 flex-col items-center justify-center gap-1 min-h-[56px] text-[11px] font-medium ${
        active ? 'text-[#e50914]' : 'text-zinc-400'
      }`}
    >
      <Icon size={20} aria-hidden="true" />
      {item.label}
    </Link>
  )
}

// Phones only: the sidebar is hidden below 768px, so this is the navigation there.
export function MobileNav() {
  return (
    <nav
      aria-label="Main"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 flex bg-[#0f0f18]/95 backdrop-blur border-t border-white/10"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <Suspense>
        {ITEMS.map((item) => (
          <Tab key={item.href} item={item} />
        ))}
      </Suspense>
    </nav>
  )
}
