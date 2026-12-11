import { useEffect, useState } from 'react'

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mediaQuery = window.matchMedia(query)
    const update = () => setMatches(mediaQuery.matches)
    mediaQuery.addEventListener('change', update)
    update()
    return () => mediaQuery.removeEventListener('change', update)
  }, [query])

  return matches
}
