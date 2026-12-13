import { Head, Reveal } from '../ui'
import photoSleep from '../assets/photo-sleep.webp'
import photoRecovery from '../assets/photo-recovery.webp'
import photoTraining from '../assets/photo-training.webp'
import photoHeart from '../assets/photo-heart.webp'

/*
 * Four tall lifestyle photos, one line each. Photos are generated (dusk light, plain black band, no brand marks).
 * Until a photo is added, the card shows a dusk wash and, in dev only, which photo it is waiting for.
 */
type Card = { key: string; title: string; photo?: string; alt: string }

const CARDS: Card[] = [
  { key: 'sleep', title: 'Sleep stages and timing, every night.', photo: photoSleep, alt: 'A woman asleep at dusk with a black band on her wrist' },
  { key: 'recovery', title: 'Recovery from your overnight HRV.', photo: photoRecovery, alt: 'A man on the edge of his bed at dawn, checking his phone' },
  { key: 'training', title: 'Training load from every workout.', photo: photoTraining, alt: 'A woman resting between kettlebell sets in a concrete gym' },
  { key: 'heart', title: 'Heart rate, live from your band.', photo: photoHeart, alt: 'A sweaty wrist wearing a black band, holding a water bottle' },
]

export default function Tracks() {
  return (
    <section className="sec tracks" aria-labelledby="tracks-title">
      <div className="wrap">
        <Head
          id="tracks-title"
          eyebrow="What it tracks"
          title={
            <>
              Wear it as you do now. <span>Read it here.</span>
            </>
          }
        />
      </div>
      <ul className="rail" aria-label="What OpenStrap tracks">
        {CARDS.map((c, i) => (
          <Reveal key={c.key} as="li" className="photo-card" delay={i * 0.08}>
            {c.photo ? (
              <img src={c.photo} alt={c.alt} width="1024" height="1536" loading="lazy" />
            ) : (
              import.meta.env.DEV && <span className="photo-card__todo">Photo needed: {c.key}</span>
            )}
            <h3 className="photo-card__title">{c.title}</h3>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
