import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDictionary, isLocale, type Locale } from '@/lib/i18n'
import { buildAlternates, buildOpenGraph } from '@/lib/metadata'
import { PageTransition } from '@/components/layout/PageTransition'
import { Button } from '@/components/ui/Button'
import { GameBlock } from '@/components/projects/GameBlock'
import { games } from '@/lib/data/games'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const t = await getDictionary(lang as Locale)
  return {
    title: t.projects.games.meta.title,
    description: t.projects.games.meta.description,
    openGraph: buildOpenGraph(lang as Locale),
    alternates: buildAlternates(lang as Locale, '/projects/games'),
  }
}

export default async function GamesPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = await getDictionary(lang as Locale)
  const { projects: p } = t

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <p className="text-sm font-medium text-[var(--color-accent)] mb-2">{p.eyebrow}</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {p.games.title} <span className="gradient-text">{p.games.title_highlight}</span>
          </h1>
          <p className="text-[var(--color-muted-foreground)] max-w-xl text-lg">{p.games.subtitle}</p>
          <Button href={`/${lang}/projects`} variant="outline" className="mt-6">
            {p.detail.all_projects}
          </Button>
        </div>
        <div className="flex flex-col gap-8">
          {games.map((game) => (
            <GameBlock key={game.slug} game={game} t={p} />
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
