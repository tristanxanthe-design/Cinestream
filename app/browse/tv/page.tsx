import { Suspense } from 'react'
import BrowseClient from '../movies/BrowseClient'

export const metadata = { title: 'Browse TV Shows — CineStream' }

export default function BrowseTVPage() {
  return (
    <Suspense>
      <BrowseClient mediaType="tv" title="Browse TV Shows" />
    </Suspense>
  )
}
