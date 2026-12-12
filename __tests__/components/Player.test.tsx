import { render, screen, fireEvent } from '@testing-library/react'
import { Player } from '@/components/Player'

describe('Player', () => {
  beforeEach(() => localStorage.clear())

  it('uses VidLink by default for movies', async () => {
    render(<Player type="movie" id={123} />)
    expect(await screen.findByTitle('Video Player')).toHaveAttribute('src', 'https://vidlink.pro/movie/123')
  })

  it('uses VidLink by default for TV with season and episode', async () => {
    render(<Player type="tv" id={456} season={2} episode={3} />)
    expect(await screen.findByTitle('Video Player')).toHaveAttribute('src', 'https://vidlink.pro/tv/456/2/3')
  })

  it('falls back to S1E1 for missing or invalid season/episode', async () => {
    render(<Player type="tv" id={456} season={NaN} />)
    expect(await screen.findByTitle('Video Player')).toHaveAttribute('src', 'https://vidlink.pro/tv/456/1/1')
  })

  it('renders a button for every server and marks the active one', () => {
    render(<Player type="movie" id={1} />)
    for (const name of ['VidLink', 'Vidking', 'VidSrc']) {
      expect(screen.getByRole('button', { name })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: 'VidLink' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('switches server on click and remembers it', async () => {
    render(<Player type="movie" id={7} />)
    fireEvent.click(screen.getByRole('button', { name: 'VidSrc' }))
    expect(await screen.findByTitle('Video Player')).toHaveAttribute('src', 'https://vidsrc.mov/embed/movie/7')
    expect(localStorage.getItem('cinestream_server')).toBe('"VidSrc"')
  })

  it('loads a saved server on first render', async () => {
    localStorage.setItem('cinestream_server', '"Vidking"')
    render(<Player type="movie" id={9} />)
    expect(await screen.findByTitle('Video Player')).toHaveAttribute(
      'src',
      'https://www.vidking.net/embed/movie/9?autoPlay=true&nextEpisode=true&episodeSelector=true&color=e50914'
    )
  })

  it('ignores an unknown saved server and uses VidLink', async () => {
    localStorage.setItem('cinestream_server', '"Gone"')
    render(<Player type="movie" id={9} />)
    expect(await screen.findByTitle('Video Player')).toHaveAttribute('src', 'https://vidlink.pro/movie/9')
  })
})

describe('Player servers', () => {
  beforeEach(() => localStorage.clear())

  it('only offers VidLink, Vidking and VidSrc', () => {
    render(<Player type="movie" id={1} />)
    expect(screen.getAllByRole('button').map(b => b.textContent)).toEqual(['VidLink', 'Vidking', 'VidSrc'])
  })

  it('builds vidsrc.mov TV URLs', async () => {
    localStorage.setItem('cinestream_server', '"VidSrc"')
    render(<Player type="tv" id={1399} season={2} episode={3} />)
    expect(await screen.findByTitle('Video Player')).toHaveAttribute('src', 'https://vidsrc.mov/embed/tv/1399/2/3')
  })

  it('sends a removed server (VidSrc ICU) back to VidLink', async () => {
    localStorage.setItem('cinestream_server', '"VidSrc ICU"')
    render(<Player type="movie" id={5} />)
    expect(await screen.findByTitle('Video Player')).toHaveAttribute('src', 'https://vidlink.pro/movie/5')
  })
})
