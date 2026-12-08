import { Bar, Button, Icon, Roll, Stage, States, Stream, Window, type Act } from '../../kit'
import m1 from '../gf-assets/m1.jpg'
import m2 from '../gf-assets/m2.jpg'
import m3 from '../gf-assets/m3.jpg'
import '../gf-assets/gf.css'
import './moment.css'

// One moment, three near-copies. Claude scores them, the pick lands with a
// reason you can read, you overrule it, one key undoes it.

const FRAMES = [
  { src: m1, score: '8.9' },
  { src: m2, score: '8.2' },
  { src: m3, score: '8.4' },
]
const REASON = 'Why DSC_0107.jpg is the pick: an over-the-shoulder glance, with the tattoo leading straight to her eyes. Soft backlight lifts her hair off the hills.'
const WORDS = REASON.split(' ').length

type S = { scored: number; pick: number | null; head: 'review' | 'reason' | 'you'; words: number }
const initial: S = { scored: 0, pick: null, head: 'review', words: 0 }
const poster: S = { scored: 3, pick: 0, head: 'reason', words: WORDS }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('scores')
  for (let i = 1; i <= 3; i++) {
    a.put({ scored: i })
    await a.wait(380)
  }
  await a.wait(400)
  a.mark('pick')
  a.put({ pick: 0, head: 'reason' })
  await a.wait(350)
  for (let i = 1; i <= WORDS; i++) {
    a.put({ words: i })
    await a.wait(55)
  }
  await a.wait(2200)
  a.mark('override')
  await a.enter('make-2', { duration: 900 })
  await a.wait(150)
  await a.click('make-2')
  a.put({ pick: 2, head: 'you' })
  await a.wait(1900)
  a.mark('undo')
  await a.key('U')
  a.put({ pick: 0, head: 'reason' })
  a.mark('end')
  await a.wait(3200)
}

export default function Moment() {
  return (
    <Stage width={880} height={540} initial={initial} poster={poster} script={script} play="loop" cursor={{ at: { x: 900, y: 560 }, style: 'real' }} keys="bottom-right" className="gf gfm">
      {(s, rect) => {
        const ring = s.pick === null ? null : rect(`photo-${s.pick}`)
        return (
          <>
          <Window className="gf-win gfm-win" title="Golden hour session">
            <div className="gfm-body">
              <div className="gf-title gfm-h">Moment 3 · 3 frames · 6:20 PM</div>
              <States
                className="gfm-sub"
                align="start"
                value={s.head}
                states={{
                  review: (
                    <span className="gfm-review">
                      <span className="gfm-dot" /> Claude is reviewing this moment
                    </span>
                  ),
                  reason: <Stream className="gf-serif gfm-reason" text={REASON} count={s.words} />,
                  you: <span className="gf-serif gfm-reason">You made DSC_0109.jpg the pick. Your taste is noted for next time.</span>,
                }}
              />
              <div className="gfm-grid">
                {FRAMES.map((f, i) => {
                  const isPick = s.pick === i
                  return (
                    <div key={i} className="gfm-card">
                      <div className="gfm-photo" data-target={`photo-${i}`}>
                        <img src={f.src} alt="" />
                        <span className="gfm-num">{i + 1}</span>
                      </div>
                      <div className="gfm-meta">
                        <span className="gf-tag" data-pick={isPick || undefined} data-on={s.scored > i || undefined}>
                          <Roll variant="fade">{s.pick === null ? 'Frame' : isPick ? 'Pick' : 'Similar'}</Roll>
                        </span>
                        <span className="gfm-score">
                          <Roll>{s.scored > i ? f.score : '–'}</Roll>
                        </span>
                      </div>
                      <States
                        className="gfm-act"
                        align="start"
                        value={isPick ? 'pick' : s.pick === null ? 'none' : 'make'}
                        states={{
                          none: <Bar w={120} h={6} tone={2} />,
                          pick: (
                            <span className="gfm-the-pick">
                              <Icon name="check" size={14} stroke={2.2} /> The pick
                            </span>
                          ),
                          make: (
                            <Button className="gf-btn" data-target={`make-${i}`} data-cursor="pointer" icon={<Icon name="check" size={14} stroke={2} />}>
                              Make this the pick
                            </Button>
                          ),
                        }}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </Window>
          {ring && ring.width > 0 && (
            <div className="gfm-ring" style={{ left: ring.x, top: ring.y, width: ring.width, height: ring.height }} />
          )}
          </>
        )
      }}
    </Stage>
  )
}
