import Image from 'next/image'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { projectColors } from '@/lib/projectColors'
import type { Game } from '@/lib/data/games'
import type { Dictionary } from '@/lib/locales'

interface GameBlockProps {
  game: Game
  t: Dictionary['projects']
}

export function GameBlock({ game, t }: GameBlockProps) {
  const color = projectColors[game.colorKey]
  const text = t.games.items[game.slug]

  return (
    <AnimatedSection>
      <article
        className="rounded-2xl overflow-hidden border bg-[var(--color-card)]"
        style={{ borderColor: color.border }}
      >
        <div className="h-1 w-full" style={{ background: color.topBar }} />
        <div className="grid lg:grid-cols-5">
          <div className="relative aspect-video lg:col-span-3">
            <Image
              src={game.cover}
              alt={`${t.detail.screenshot_alt} ${game.title}`}
              fill
              quality={90}
              sizes="(max-width: 1024px) 100vw, 690px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start justify-center gap-4 p-6 sm:p-8 lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-bold">{game.title}</h2>
            <p className="text-[var(--color-muted-foreground)] leading-relaxed">{text.description}</p>
            {game.itch && (
              <a
                href={game.itch}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 hover:shadow-lg"
                style={{ background: color.topBar, color: '#fff' }}
              >
                {t.detail.play_itch}
              </a>
            )}
            <p className="text-sm font-medium text-[var(--color-muted-foreground)]">{text.availability}</p>
          </div>
        </div>
      </article>
    </AnimatedSection>
  )
}
