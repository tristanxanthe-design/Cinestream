'use client'

import { PROVIDERS, DEFAULT_PROVIDER, getProvider, buildEmbedUrl } from '@/lib/providers'
import { useLocalStorage } from '@/hooks/useLocalStorage'

interface PlayerProps {
  type: 'movie' | 'tv'
  id: number
  season?: number
  episode?: number
  title?: string
}

export function Player({ type, id, season, episode, title }: PlayerProps) {
  // Saved by name (not index) so reordering servers never sends a user to the wrong one.
  const [savedName, setSavedName, hydrated] = useLocalStorage<string>('cinestream_server', DEFAULT_PROVIDER)
  const provider = getProvider(savedName)
  const src = buildEmbedUrl(provider, type, id, season, episode)

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Video server">
        {PROVIDERS.map(p => {
          const active = p.name === provider.name
          return (
            <button
              key={p.name}
              type="button"
              aria-pressed={active}
              onClick={() => setSavedName(p.name)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                active ? 'bg-red-600 text-white' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              {p.name}
            </button>
          )
        })}
      </div>
      {hydrated ? (
        <iframe
          key={src}
          src={src}
          title={title ? `${title} video player` : 'Video Player'}
          className="w-full aspect-video rounded-lg bg-black"
          referrerPolicy="origin"
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
        />
      ) : (
        // Wait for the saved server before loading, so the embed only loads once.
        <div className="w-full aspect-video rounded-lg bg-black" aria-hidden="true" />
      )}
    </div>
  )
}
