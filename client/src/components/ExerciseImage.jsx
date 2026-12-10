import { useEffect, useState } from 'react'

export default function ExerciseImage({ media, alt }) {
  const [frame, setFrame] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!media || failed) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }
    const timer = setInterval(
      () => setFrame((current) => (current + 1) % media.length),
      900,
    )
    return () => clearInterval(timer)
  }, [media, failed])

  if (!media || failed) return null

  return (
    <img
      src={media[frame]}
      alt={alt}
      width="96"
      height="96"
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-20 w-20 shrink-0 rounded-btn bg-white object-cover md:h-24 md:w-24"
    />
  )
}