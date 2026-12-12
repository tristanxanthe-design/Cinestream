import { getTrendingPeople } from '@/lib/tmdb'
import { PersonCard } from '@/components/PersonCard'

export const metadata = { title: 'Celebrities — CineStream' }
export const revalidate = 3600

export default async function CelebritiesPage() {
  const data = await getTrendingPeople().catch(() => null)

  return (
    <div className="pt-12 pb-24 px-6 md:px-12">
      <h1 className="text-white text-3xl md:text-4xl font-extrabold tracking-tight mb-2">Celebrities</h1>
      <p className="text-zinc-400 text-sm mb-8">Trending this week</p>
      {data && data.results.length > 0 ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-6 justify-items-center">
          {data.results.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </div>
      ) : (
        <p className="text-zinc-400">Couldn&apos;t load celebrities right now. Please try again later.</p>
      )}
    </div>
  )
}
