import { Helmet } from 'react-helmet-async'
import meta from '../../data/meta.json'

function getOrigin(fallbackSiteUrl: string): string {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin.replace(/\/$/, '')
  }
  return fallbackSiteUrl.replace(/\/$/, '')
}

function toAbsoluteOgImage(path: string, origin: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  const p = path.startsWith('/') ? path : `/${path}`
  return origin ? `${origin}${p}` : p
}

export function PageHelmet({
  title,
  description,
  ogImage,
}: {
  title: string
  description: string
  ogImage?: string
}) {
  const origin = getOrigin(meta.siteUrl)
  const img = ogImage ?? meta.defaultOgImage
  const ogImageUrl = toAbsoluteOgImage(img, origin)

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImageUrl} />
    </Helmet>
  )
}

type CaseStudyHelmetData = {
  title: string
  about: { paragraphs: string[] }
  heroImage: string
}

/** Title pattern: «Проект — Кобелева Анастасия»; description and og:image from case study data. */
export function CaseStudyHelmet({ data }: { data: CaseStudyHelmetData }) {
  const shortTitle = data.title.includes(' — ')
    ? data.title.split(' — ')[0]!.trim()
    : data.title.trim()
  const title = `${shortTitle} — ${meta.authorName}`
  const description = data.about.paragraphs[0] ?? meta.defaultDescription

  return <PageHelmet title={title} description={description} ogImage={data.heroImage} />
}
