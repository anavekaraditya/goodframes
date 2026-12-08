import { Roll, Stage, type Act } from '../../kit'
import { SlidersHorizontal } from 'lucide-react'
import { Window } from '../../kit'
import photo from '../gf-assets/gem.jpg'
import '../gf-assets/gf.css'
import './gem.css'

// A hidden gem: a strong frame with a fixable flaw. The recipe is applied on
// your Mac as a preview; E flips between before and after, and the score it
// would earn after the edit is shown beside the score it has now.

type S = { gem: boolean; after: boolean }
const initial: S = { gem: false, after: false }
const poster: S = { gem: true, after: true }

async function script(a: Act<S>) {
  await a.wait(1200)
  a.mark('gem')
  a.put({ gem: true })
  await a.wait(1800)
  a.mark('after')
  await a.key('E')
  a.put({ after: true })
  await a.wait(2600)
  await a.key('E')
  a.put({ after: false })
  await a.wait(1500)
  await a.key('E')
  a.put({ after: true })
  a.mark('end')
  await a.wait(3000)
}

const ROWS: [string, string][] = [
  ['Impact', '5.6'],
  ['Composition', '7.9'],
  ['Technical', '8.6'],
]

export default function Gem() {
  return (
    <Stage width={880} height={540} initial={initial} poster={poster} script={script} play="loop" keys="bottom-left" className="gf gfg">
      {(s) => (
        <Window className="gf-win gfg-win" title="Golden hour session">
          <div className="gfg-body">
            <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
              <filter id="gfg-lift" colorInterpolationFilters="sRGB">
                <feComponentTransfer>
                  <feFuncR type="gamma" amplitude="1.08" exponent="0.48" offset="0.02" />
                  <feFuncG type="gamma" amplitude="1.04" exponent="0.5" offset="0.015" />
                  <feFuncB type="gamma" amplitude="0.98" exponent="0.56" offset="0.01" />
                </feComponentTransfer>
              </filter>
            </svg>
            <div className="gfg-view">
              <div className="gfg-photo" data-after={s.after || undefined}>
                <img src={photo} alt="" className="gfg-before" />
                <img src={photo} alt="" className="gfg-after" />
                <span className="gfg-label">
                  <Roll variant="fade">{s.after ? 'After the recipe' : 'Original'}</Roll>
                </span>
              </div>
            </div>
            <aside className="gfg-panel">
              <span className="gf-tag" data-gem={s.gem || undefined}>
                <Roll variant="fade">{s.gem ? 'Hidden gem' : 'Reviewed'}</Roll>
              </span>
              <div className="gfg-file">DSC_0113.jpg</div>
              <div className="gf-serif gfg-why">A strong, moody composition, but his face is lost in shadow.</div>
              <div className="gfg-scores">
                <div className="gfg-score">
                  <span>Now</span>
                  <b>5.6</b>
                </div>
                <div className="gfg-score" data-on={s.gem || undefined} data-lit={s.after || undefined}>
                  <span>After edit</span>
                  <b>8.4</b>
                </div>
              </div>
              <div className="gfg-recipe" data-on={s.gem || undefined}>
                <div className="gfg-recipe-h">
                  <SlidersHorizontal size={14} strokeWidth={2} /> Edit recipe
                </div>
                <div>Lift exposure +1.3 and shadows +40 to bring out his face; keep the sky warm.</div>
              </div>
              <div className="gfg-rows">
                {ROWS.map(([k, v]) => (
                  <div key={k} className="gfg-row">
                    <span>{k}</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </Window>
      )}
    </Stage>
  )
}
