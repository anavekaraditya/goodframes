import { Button, Collapse, Count, Field, Stage, States, Stream, Window, type Act } from '../../kit'
import p1 from '../gf-assets/p1.jpg'
import p2 from '../gf-assets/p2.jpg'
import p5 from '../gf-assets/p5.jpg'
import '../gf-assets/gf.css'
import './brief.css'

// Before anything is sent for review you tell Claude what the shoot is for.
// It writes a short brief, shows the price, and starts only when you confirm.

const ASK = 'A styled portfolio session. Natural expressions, and I love sun flare.'
const REPLY = 'Got it. I’ll favour unforced expressions and backlit frames, and keep one pick per moment.'
const RW = REPLY.split(' ').length
const BRIEF = [
  ['Keep', 'Natural, unforced expressions'],
  ['Favour', 'Sun flare and warm backlight'],
  ['Photos you need', '40'],
]

type S = { draft: string; sent: boolean; thinking: boolean; words: number; lines: number; cost: boolean; go: 'start' | 'going' }
const initial: S = { draft: '', sent: false, thinking: false, words: 0, lines: 0, cost: false, go: 'start' }
const poster: S = { draft: '', sent: true, thinking: false, words: RW, lines: 3, cost: true, go: 'start' }

async function script(a: Act<S>) {
  await a.wait(700)
  a.mark('type')
  await a.type('draft', ASK, { interval: 32 })
  await a.wait(300)
  await a.key('Return')
  a.put({ sent: true, draft: '', thinking: true })
  await a.wait(1000)
  a.mark('reply')
  a.put({ thinking: false })
  for (let i = 1; i <= RW; i++) {
    a.put({ words: i })
    if (i % 5 === 0) a.put({ lines: Math.min(3, i / 5) })
    await a.wait(55)
  }
  a.put({ lines: 3 })
  await a.wait(500)
  a.mark('cost')
  a.put({ cost: true })
  await a.wait(1400)
  await a.enter('start', { duration: 900 })
  await a.click('start')
  a.put({ go: 'going' })
  a.mark('end')
  await a.wait(2600)
}

export default function Brief() {
  return (
    <Stage width={880} height={444} initial={initial} poster={poster} script={script} play="loop" cursor={{ at: { x: 900, y: 560 }, style: 'real' }} keys="bottom-left" className="gf gfb">
      {(s) => (
        <Window className="gf-win gfb-win" title="Golden hour session · 120 photos">
          <div className="gfb-body">
            <section className="gfb-chat">
              <div className="gfb-strip">
                {[p1, p2, p5].map((src, i) => (
                  <img key={i} src={src} alt="" />
                ))}
                <span className="gfb-more">+117</span>
              </div>
              <div className="gfb-thread">
                <div className="gf-serif gfb-claude">What is this shoot for? Tell me who matters and the look you like.</div>
                <Collapse open={s.sent} reveal="drop" from="below">
                  <div className="gfb-me">{ASK}</div>
                </Collapse>
                <Collapse open={s.thinking}>
                  <div className="gfb-thinking">Claude is reading the shoot</div>
                </Collapse>
                <Collapse open={s.words > 0}>
                  <Stream className="gf-serif gfb-claude" text={REPLY} count={s.words} />
                </Collapse>
              </div>
              <Field className="gfb-composer" value={s.draft} placeholder="Describe the shoot" focused={!s.sent} />
            </section>
            <aside className="gfb-brief">
              <div className="gf-title">The brief</div>
              <div className="gfb-lines">
                {BRIEF.map(([k, v], i) => (
                  <div key={k} className="gfb-line" data-on={s.lines > i || undefined}>
                    <span>{k}</span>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
              <div className="gfb-cost" data-on={s.cost || undefined}>
                <span>Review cost</span>
                <b>
                  <em>about</em> <Count value={s.cost ? 0.35 : 0} duration={900} format={(n) => `$${n.toFixed(2)}`} />
                </b>
                <small>Nothing is sent until you start.</small>
              </div>
              <Button className="gf-btn gfb-start" variant="primary" size="large" data-target="start" data-cursor="pointer">
                <States value={s.go} states={{ start: 'Start the cull', going: 'Culling 120 photos…' }} />
              </Button>
            </aside>
          </div>
        </Window>
      )}
    </Stage>
  )
}
