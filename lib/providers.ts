export interface Provider {
  name: string
  baseUrl: string
  moviePattern: string
  tvPattern: string
  params: string
}

// First entry is the default server.
export const PROVIDERS: Provider[] = [
  {
    name: "VidLink",
    baseUrl: "https://vidlink.pro",
    moviePattern: "/movie/{id}",
    tvPattern: "/tv/{id}/{season}/{episode}",
    params: ""
  },
  {
    name: "Vidking",
    baseUrl: "https://www.vidking.net",
    moviePattern: "/embed/movie/{id}",
    tvPattern: "/embed/tv/{id}/{season}/{episode}",
    params: "?autoPlay=true&nextEpisode=true&episodeSelector=true&color=e50914"
  },
  {
    name: "Vidy",
    baseUrl: "https://vidy.st",
    moviePattern: "/movie/{id}",
    tvPattern: "/tv/{id}/{season}/{episode}",
    // CineStream has its own episode list, so hide Vidy's picker and next-episode button.
    params: "?color=e50914&episodeSelector=false&nextEpisode=false&autoplayNextEpisode=false"
  },
  {
    name: "VidSrc",
    baseUrl: "https://vidsrc.mov",
    moviePattern: "/embed/movie/{id}",
    tvPattern: "/embed/tv/{id}/{season}/{episode}",
    params: ""
  }
]

export const DEFAULT_PROVIDER = PROVIDERS[0].name

export function getProvider(name: string | null | undefined): Provider {
  return PROVIDERS.find(p => p.name === name) ?? PROVIDERS[0]
}

function positiveInt(n: number | undefined): number {
  return typeof n === 'number' && Number.isInteger(n) && n > 0 ? n : 1
}

export function buildEmbedUrl(provider: Provider, type: 'movie' | 'tv', id: number, season?: number, episode?: number): string {
  const pattern = type === 'movie' ? provider.moviePattern : provider.tvPattern
  const path = pattern
    .replace('{id}', String(id))
    .replace('{season}', String(positiveInt(season)))
    .replace('{episode}', String(positiveInt(episode)))
  return `${provider.baseUrl}${path}${provider.params}`
}
