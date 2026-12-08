import { links } from '../content'
import { AppIcon } from './Icons'
import { Popover } from './Popover'
import { HeroWaves } from './Waves'

/** The header: the app header's sea, the pitch, and the popover hanging from the menu bar. It
 * slides up under the menu bar, so the bar's clear at the top and the sea runs through it. */
export function Hero({ scrolled }: { scrolled: boolean }) {
  return (
    <div className="hero">
      <section id="top" className="hero-inner">
        <div className="hero-copy">
          <AppIcon />
          <h1 className="hero-title">What's running on that port?</h1>
          <p className="hero-lead">
            Port is a free menu bar app that lists every listening port on your Mac, and the project, database, container or app that opened it.
          </p>
          <div className="hero-actions">
            <a className="cta" href={links.latest}>
              Download for Mac
            </a>
          </div>
          <p className="hero-note">Free, for macOS 14 or later.</p>
        </div>
        <div className="hero-shot">
          <div className={scrolled ? 'pop closed' : 'pop'}>
            <Popover />
          </div>
        </div>
      </section>
      <HeroWaves />
    </div>
  )
}
