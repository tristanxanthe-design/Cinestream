import { Suspense } from 'react'
import BrowseClient from './BrowseClient'

export const metadata = { title: 'Browse Movies — CineStream' }

export default function BrowseMoviesPage() {
  return (
    <Suspense>
      <BrowseClient mediaType="movie" title="Browse Movies" />
    </Suspense>
  )
}
