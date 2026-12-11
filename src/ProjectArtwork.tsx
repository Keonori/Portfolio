import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { atlasReelPoster, atlasRoute, fungiSummer, type Project, type ProjectImage } from './content'
import { media } from './motion'

export type Still = Pick<ProjectImage, 'asset' | 'width' | 'height' | 'alt'>

export function ProjectStill({ image }: { image: Still }) {
  const ref = useRef<HTMLImageElement>(null)
  const visible = useInView(ref, {
    margin: '160px',
    once: true,
    initial: typeof IntersectionObserver === 'undefined',
  })

  return (
    <img
      ref={ref}
      src={visible ? media(image.asset) : undefined}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      fetchPriority="low"
    />
  )
}

export function shortPoster(asset: string): Still {
  return { asset, width: 360, height: 640, alt: 'Персонаж на фоне календаря в опубликованном YouTube Short' }
}

export function ProjectArtwork({ project }: { project: Project }) {
  const firstVideo = project.videos?.[0]
  if (firstVideo) return <ProjectStill image={shortPoster(firstVideo.poster)} />
  if (project.demo) return <ProjectStill image={project.demo} />
  if (project.id === 'influence') return <ProjectStill image={atlasReelPoster} />
  if (project.id === 'smm') {
    return (
      <>
        <ProjectStill image={atlasRoute} />
        <ProjectStill image={fungiSummer} />
      </>
    )
  }
  return null
}
