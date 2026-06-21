import { useMemo, useRef, useState } from 'react'
import { Button, PhoneFrame, ProgressLine, ScreenLabel, SegmentedControl } from './ui'
import { ChainDots, PoseSkeleton, PoseSvg } from './PoseFigure'
import { CHAIN_LABELS, STD, YOU, lerpPose } from '#/lib/pose'

const TWILIGHT = 'var(--twilight-600)'
const EMBER = 'var(--ember-600)'
const INK = 'var(--ink-500)'

const LEGEND = (
  <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 24, flexWrap: 'wrap' }}>
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
      <span style={{ width: 22, height: 3, borderRadius: 2, background: TWILIGHT }} />
      <span className="ff-cjk-ui" style={{ fontSize: 13, color: 'var(--text-muted)' }}>标准动作</span>
    </span>
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
      <span style={{ width: 22, height: 0, borderTop: `3px dashed ${EMBER}` }} />
      <span className="ff-cjk-ui" style={{ fontSize: 13, color: 'var(--text-muted)' }}>你的动作</span>
    </span>
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '.04em', color: 'var(--text-faint)' }}>
      6 SCREENS · 2 COMPARE MODES
    </span>
  </div>
)

/** Shared state across the prototype's 6 screens — mirrors the original DCLogic component state. */
function useBaselineState() {
  const [gender, setGender] = useState<'女' | '男'>('女')
  const [height, setHeight] = useState<'160' | '170' | '180'>('170')
  const [phaseT, setPhaseT] = useState(0.5)
  const [wipe, setWipe] = useState(0.5)
  const [showNotes] = useState(true)
  const journeyValue = 0.58

  return { gender, setGender, height, setHeight, phaseT, setPhaseT, wipe, setWipe, showNotes, journeyValue }
}

export function BaselinePrototype() {
  const s = useBaselineState()

  return (
    <div style={{ width: 'max-content', minWidth: '100%', minHeight: '100vh', boxSizing: 'border-box', padding: '56px 64px 72px', background: '#DED5C4' }}>
      <div style={{ maxWidth: 760, marginBottom: 48 }}>
        <div className="ff-cjk-ui" style={{ fontSize: 12, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>
          Farfield Works · 交互原型
        </div>
        <h1 className="ff-cjk-text" style={{ fontWeight: 400, fontSize: 46, lineHeight: 1.1, letterSpacing: '-.015em', color: 'var(--text-title)', margin: '16px 0 0' }}>
          底线 — 把网球,拆成可以临摹的动作
        </h1>
        <p className="ff-cjk-text" style={{ fontSize: 19, lineHeight: 1.6, color: 'var(--text-muted)', margin: '18px 0 0', maxWidth: 600 }}>
          写过羽毛球、乒乓球的肌肉记忆,常常是网球入门的阻力。这套原型不催你快,而是给你一个对的样子去对照:看专业球员的发力次序,在客厅里临摹,录下来,和范本叠在一起,看差别断在哪一节。
        </p>
        {LEGEND}
      </div>

      <div style={{ display: 'flex', gap: 52, alignItems: 'flex-start' }}>
        <Screen01Onboard s={s} />
        <Screen02Library s={s} />
        <Screen03Teach s={s} />
        <Screen04Overlay s={s} />
        <Screen05Wipe s={s} />
        <Screen06Journey s={s} />
      </div>
    </div>
  )
}

type S = ReturnType<typeof useBaselineState>

function ScreenCol({ index, subtitle, mark, children }: { index: string; subtitle: string; mark?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ flex: 'none', width: 392, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <ScreenLabel index={index} subtitle={subtitle} mark={mark} />
      <PhoneFrame>{children}</PhoneFrame>
    </div>
  )
}

// ---------------------------------------------------------------- 01 建档
function Screen01Onboard({ s }: { s: S }) {
  const previewPose = STD[1]
  return (
    <ScreenCol index="01 · 建档" subtitle="认识你的身形,校准范本">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '10px 28px 26px', minHeight: 0 }}>
        <div className="ff-cjk-ui" style={{ fontSize: 12, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--mark)' }}>底线 · baseline</div>
        <h2 className="ff-cjk-text" style={{ fontWeight: 400, fontSize: 28, lineHeight: 1.24, letterSpacing: '-.01em', color: 'var(--text-title)', margin: '16px 0 0' }}>
          先认识你的身形。
        </h2>
        <p className="ff-cjk-text" style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--text-muted)', margin: '13px 0 0' }}>
          范本按你的性别与身高校准——让旧的肌肉记忆,有一个对的样子可以对照。
        </p>

        <div className="ff-cjk-ui" style={{ marginTop: 28, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>性别</div>
        <div style={{ marginTop: 11 }}>
          <SegmentedControl
            options={[{ value: '女', label: '女' }, { value: '男', label: '男' }]}
            value={s.gender}
            onChange={s.setGender}
          />
        </div>

        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span className="ff-cjk-ui" style={{ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>身高范本</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>{s.height} cm</span>
        </div>
        <div style={{ marginTop: 11 }}>
          <SegmentedControl
            options={[{ value: '160', label: '160' }, { value: '170', label: '170' }, { value: '180', label: '180' }]}
            value={s.height}
            onChange={s.setHeight}
          />
        </div>

        <div style={{ marginTop: 22, flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-well)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--line-hair)', position: 'relative' }}>
          <div style={{ width: 118, height: 172 }}>
            <PoseSvg><PoseSkeleton pose={previewPose} color="var(--ink-400)" width={3} /></PoseSvg>
          </div>
          <span style={{ position: 'absolute', left: 18, bottom: 16, fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '.04em', color: 'var(--text-faint)' }}>
            范本 · {s.gender} {s.height}
          </span>
        </div>

        <div style={{ marginTop: 18, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.5, letterSpacing: '.02em', color: 'var(--text-muted)' }}>
          课程 · 10 节教练课 + 10 次发球机 → 底线对拉
        </div>
        <div style={{ marginTop: 16 }}>
          <Button variant="primary">开始临摹</Button>
        </div>
      </div>
    </ScreenCol>
  )
}

// ---------------------------------------------------------------- 02 动作库
function MiniFigure({ poseIdx, size }: { poseIdx: number; size: [number, number] }) {
  return (
    <div style={{ width: size[0], height: size[1], flex: 'none' }}>
      <PoseSvg><PoseSkeleton pose={STD[poseIdx]} color={INK} width={3.2} /></PoseSvg>
    </div>
  )
}

function Screen02Library({ s }: { s: S }) {
  const rows = [
    { label: '正手', sub: '上旋抽击', meta: '3 / 10', pose: 1, active: true },
    { label: '反手', sub: '单手 · 双手', meta: '0 / 10', pose: 0, active: false },
    { label: '发球', sub: '平击 · 上旋', meta: '0 / 10', pose: 2, active: false },
    { label: '截击', sub: '网前快挡', meta: '0 / 10', pose: 1, active: false },
  ]
  return (
    <ScreenCol index="02 · 动作库" subtitle="四记基础挥拍,各自一段旅程">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '14px 28px 0', minHeight: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div className="ff-cjk-ui" style={{ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>下午好</div>
            <h2 className="ff-cjk-text" style={{ fontWeight: 400, fontSize: 23, lineHeight: 1.2, color: 'var(--text-title)', margin: '6px 0 0', whiteSpace: 'nowrap' }}>今天临摹哪一记?</h2>
          </div>
          <span className="ff-cjk-ui" style={{ fontSize: 13, color: 'var(--text-muted)', background: 'var(--surface-well)', border: '1px solid var(--line-hair)', borderRadius: 'var(--radius-pill)', padding: '7px 14px', whiteSpace: 'nowrap' }}>
            {s.gender} · {s.height}
          </span>
        </div>

        <div style={{ marginTop: 20, background: 'var(--surface-raised)', border: '1px solid var(--line-hair)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
          <MiniFigure poseIdx={1} size={[54, 64]} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="ff-cjk-ui" style={{ fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--mark)' }}>继续</div>
            <div className="ff-cjk-text" style={{ fontSize: 20, color: 'var(--text-title)', marginTop: 3 }}>正手 · 上旋抽击</div>
            <div style={{ marginTop: 10, height: 3, background: 'var(--progress-track)', borderRadius: 2, position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '30%', background: 'var(--progress-fill)', borderRadius: 2 }} />
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginTop: 7 }}>3 / 10 次</div>
          </div>
        </div>

        <div className="ff-cjk-ui" style={{ marginTop: 24, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>四记基础挥拍</div>

        <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column' }}>
          {rows.map((r, i) => (
            <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: 15, padding: '16px 2px', borderBottom: i < rows.length - 1 ? '1px solid var(--line-hair)' : 'none' }}>
              <MiniFigure poseIdx={r.pose} size={[40, 52]} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="ff-cjk-text" style={{ fontSize: 18, color: 'var(--text-title)' }}>{r.label}</div>
                <div className="ff-cjk-ui" style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{r.sub}</div>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: r.active ? 'var(--text-muted)' : 'var(--text-faint)' }}>{r.meta}</span>
              <span style={{ color: 'var(--text-faint)', fontSize: 18 }}>›</span>
            </div>
          ))}
        </div>
      </div>

      <TabBar />
    </ScreenCol>
  )
}

function TabBar() {
  const items = [
    { label: '动作', active: true, icon: <circle cx={12} cy={6} r={2.4} /> },
    { label: '录制', active: false },
    { label: '旅程', active: false },
    { label: '我', active: false },
  ]
  return (
    <div style={{ height: 74, flex: 'none', borderTop: '1px solid var(--line-hair)', background: 'var(--surface-raised)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 16px' }}>
      {items.map((it) => (
        <div key={it.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, color: it.active ? 'var(--text-title)' : 'var(--text-faint)' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
            {it.icon ?? <circle cx={12} cy={12} r={8} />}
          </svg>
          <span className="ff-cjk-ui" style={{ fontSize: 11 }}>{it.label}</span>
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------- 03 教学
function Screen03Teach({ s }: { s: S }) {
  const pose = STD[1]
  return (
    <ScreenCol index="03 · 教学" subtitle="看专业球员的发力次序">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '8px 28px 24px', minHeight: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: 22 }}>‹</span>
          <span className="ff-cjk-text" style={{ fontSize: 17, color: 'var(--text-title)', whiteSpace: 'nowrap' }}>正手 · 上旋抽击</span>
          <span className="ff-cjk-ui" style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--surface-well)', border: '1px solid var(--line-hair)', borderRadius: 'var(--radius-pill)', padding: '5px 11px', whiteSpace: 'nowrap' }}>
            {s.gender} · {s.height}
          </span>
        </div>

        <div style={{ marginTop: 14, flex: 1, minHeight: 0, background: 'var(--surface-well)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--line-hair)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '78%', height: '84%' }}>
            <PoseSvg>
              <path d="M 56 150 Q 122 28 192 136" stroke="var(--twilight-200)" strokeWidth={2} fill="none" strokeDasharray="2 7" opacity={0.85} />
              <PoseSkeleton pose={pose} color={TWILIGHT} width={2.7} />
              <ChainDots pose={pose} />
            </PoseSvg>
          </div>
          <span className="ff-cjk-ui" style={{ position: 'absolute', left: 16, top: 14, fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>击球瞬间</span>
        </div>

        <div className="ff-cjk-ui" style={{ marginTop: 20, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>发力的次序</div>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '6%', right: '6%', top: 8, height: 2, background: 'var(--progress-track)' }} />
          {CHAIN_LABELS.map((lab, i) => (
            <div key={lab} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: EMBER,
                  transformBox: 'fill-box',
                  transformOrigin: 'center',
                  display: 'block',
                  animation: `chainPulse 2.7s var(--ease-inout) ${i * 0.42}s infinite`,
                }}
              />
              <span className="ff-cjk-ui" style={{ fontSize: 12, color: 'var(--text-muted)' }}>{lab}</span>
            </div>
          ))}
        </div>
        <p className="ff-cjk-text" style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--text-muted)', margin: '18px 0 0', fontStyle: 'italic' }}>
          力从地面起,逐节传递到拍头——你不是用手臂打球,是把地面的力,送到弦上。
        </p>

        <div style={{ marginTop: 'auto', paddingTop: 18 }}>
          <Button variant="primary">对照我的动作</Button>
        </div>
      </div>
    </ScreenCol>
  )
}

// ---------------------------------------------------------------- 04 对照 · 叠加
function Screen04Overlay({ s }: { s: S }) {
  const stdPose = useMemo(() => lerpPose(STD, s.phaseT), [s.phaseT])
  const youPose = useMemo(() => lerpPose(YOU, s.phaseT), [s.phaseT])
  const phaseLabel = s.phaseT < 0.3 ? '引拍' : s.phaseT < 0.72 ? '击球' : '随挥'

  return (
    <ScreenCol index="04 · 对照 · 叠加 · 招牌交互" subtitle="拖动相位,看两条动力链何处分开" mark>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '8px 28px 22px', minHeight: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="ff-cjk-text" style={{ fontSize: 17, color: 'var(--text-title)', whiteSpace: 'nowrap' }}>对照 · 叠加</span>
          <span style={{ display: 'inline-flex', gap: 14, alignItems: 'center' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 16, height: 3, borderRadius: 2, background: TWILIGHT }} />
              <span className="ff-cjk-ui" style={{ fontSize: 11, color: 'var(--text-muted)' }}>标准</span>
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 16, height: 0, borderTop: `3px dashed ${EMBER}` }} />
              <span className="ff-cjk-ui" style={{ fontSize: 11, color: 'var(--text-muted)' }}>你的</span>
            </span>
          </span>
        </div>

        <div style={{ marginTop: 12, height: 300, flex: 'none', background: 'var(--surface-well)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--line-hair)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '62%', height: '90%' }}>
            <PoseSvg>
              <PoseSkeleton pose={stdPose} color={TWILIGHT} width={2.7} />
              <PoseSkeleton pose={youPose} color={EMBER} width={2.4} dash="5 6" />
            </PoseSvg>
          </div>
          <span className="ff-cjk-ui" style={{ position: 'absolute', right: 16, top: 14, fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--mark)' }}>{phaseLabel}</span>
        </div>

        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
          <span className="ff-cjk-ui" style={{ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>引拍</span>
          <span className="ff-cjk-ui" style={{ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>击球</span>
          <span className="ff-cjk-ui" style={{ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>随挥</span>
        </div>
        <input
          className="ff-range"
          type="range"
          min={0}
          max={1}
          step={0.001}
          value={s.phaseT}
          onInput={(e) => s.setPhaseT(parseFloat((e.target as HTMLInputElement).value))}
          onChange={(e) => s.setPhaseT(parseFloat(e.target.value))}
          style={{ marginTop: 10 }}
        />

        {s.showNotes && (
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 13 }}>
            <Note>引拍时手肘抬得偏高,力先从肩走了。</Note>
            <Note>触球点略靠后,可以再往前小半步。</Note>
            <Note>随挥收得不错,这一节保持。</Note>
          </div>
        )}

        <div style={{ marginTop: 'auto', paddingTop: 18, display: 'flex', alignItems: 'center', gap: 18 }}>
          <RecordDot pulse />
          <div>
            <div className="ff-cjk-ui" style={{ fontSize: 13, color: 'var(--text-title)' }}>重新录一次</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>第 4 次 · 0.9 s</div>
          </div>
        </div>
      </div>
    </ScreenCol>
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: 11 }}>
      <span style={{ color: 'var(--mark)', fontFamily: 'var(--font-text)', lineHeight: 1.4 }}>—</span>
      <p className="ff-cjk-text" style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: 'var(--text-body)' }}>{children}</p>
    </div>
  )
}

function RecordDot({ pulse }: { pulse?: boolean }) {
  return (
    <div
      style={{
        width: 60,
        height: 60,
        borderRadius: '50%',
        border: '2px solid var(--ember-600)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 'none',
        animation: pulse ? 'recPulse 2.6s var(--ease-inout) infinite' : undefined,
      }}
    >
      <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--ember-600)' }} />
    </div>
  )
}

// ---------------------------------------------------------------- 05 对照 · 擦除
function Screen05Wipe({ s }: { s: S }) {
  const ref = useRef<HTMLDivElement>(null)

  const setFromEvent = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    s.setWipe(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)))
  }

  const clip = `inset(0 ${(100 - s.wipe * 100).toFixed(2)}% 0 0)`

  return (
    <ScreenCol index="05 · 对照 · 擦除 · 变体" subtitle="左右拖动,一边你的、一边范本" mark>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '8px 28px 22px', minHeight: 0 }}>
        <span className="ff-cjk-text" style={{ fontSize: 17, color: 'var(--text-title)' }}>对照 · 擦除</span>

        <div
          ref={ref}
          onPointerDown={(e) => setFromEvent(e)}
          onPointerMove={(e) => { if (e.buttons === 1) setFromEvent(e) }}
          style={{ marginTop: 14, flex: 1, minHeight: 0, background: 'var(--surface-well)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--line-hair)', position: 'relative', overflow: 'hidden', cursor: 'ew-resize', touchAction: 'none', userSelect: 'none' }}
        >
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '60%', height: '80%' }}><PoseSvg><PoseSkeleton pose={STD[1]} color={TWILIGHT} width={3} /></PoseSvg></div>
          </div>
          <div style={{ position: 'absolute', inset: 0, clipPath: clip, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'color-mix(in oklab, var(--ember-600) 5%, transparent)' }}>
            <div style={{ width: '60%', height: '80%' }}><PoseSvg><PoseSkeleton pose={YOU[1]} color={EMBER} width={3} /></PoseSvg></div>
          </div>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${s.wipe * 100}%`, width: 2, background: 'var(--ink-700)', transform: 'translateX(-1px)' }}>
            <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 30, height: 30, borderRadius: '50%', background: 'var(--surface-raised)', border: '1px solid var(--line-strong)', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: 13 }}>⇄</span>
          </div>
          <span className="ff-cjk-ui" style={{ position: 'absolute', left: 16, top: 14, fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--mark)' }}>你的</span>
          <span className="ff-cjk-ui" style={{ position: 'absolute', right: 16, top: 14, fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--twilight-600)' }}>标准</span>
        </div>

        <p className="ff-cjk-text" style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--text-muted)', margin: '20px 0 0', fontStyle: 'italic' }}>
          拖动比较——看差别断在哪一节。同一个击球瞬间,你的拍头还没追上。
        </p>

        <Note>手腕滞后,触球点比范本低了一截。</Note>

        <div style={{ marginTop: 'auto', paddingTop: 18, display: 'flex', alignItems: 'center', gap: 18 }}>
          <RecordDot />
          <div>
            <div className="ff-cjk-ui" style={{ fontSize: 13, color: 'var(--text-title)' }}>再录一次</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>第 4 次 · 0.9 s</div>
          </div>
        </div>
      </div>
    </ScreenCol>
  )
}

// ---------------------------------------------------------------- 06 旅程
function Screen06Journey({ s }: { s: S }) {
  return (
    <ScreenCol index="06 · 旅程" subtitle="一条通向底线对拉的线路">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '10px 28px 26px', minHeight: 0 }}>
        <div className="ff-cjk-ui" style={{ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>你的旅程</div>
        <h2 className="ff-cjk-text" style={{ fontWeight: 400, fontSize: 26, lineHeight: 1.2, color: 'var(--text-title)', margin: '8px 0 0' }}>通向底线对拉</h2>

        <div style={{ marginTop: 24 }}>
          <ProgressLine value={s.journeyValue} from="入门" to="底线对拉" meta="12 / 20 站" />
        </div>

        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'center' }}>
          <GuideFigure caption="你在第 12 站,距底线对拉还有 8 站。" />
        </div>

        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column' }}>
          <JourneyRow dot="done" title="第 5 节课 · 正手定型" meta="已通过" num="05" />
          <JourneyRow dot="here" title="第 12 站 · 发球机 80 km/h" meta="现在" num="12" metaColor="var(--accent)" />
          <JourneyRow dot="ahead" title="第 20 站 · 上场底线对拉" meta="还有 8 站" num="20" muted last />
        </div>

        <div style={{ marginTop: 'auto', paddingTop: 16, fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '.02em', color: 'var(--text-muted)' }}>
          已练 14 次 · 累计 3 小时 20 分
        </div>
      </div>
    </ScreenCol>
  )
}

function JourneyRow({ dot, title, meta, num, metaColor, muted, last }: { dot: 'done' | 'here' | 'ahead'; title: string; meta: string; num: string; metaColor?: string; muted?: boolean; last?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 2px', borderBottom: last ? 'none' : '1px solid var(--line-hair)' }}>
      {dot === 'done' && <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--progress-fill)', flex: 'none' }} />}
      {dot === 'here' && <span style={{ width: 13, height: 13, borderRadius: '50%', background: 'var(--progress-here)', boxShadow: '0 0 0 4px color-mix(in oklab, var(--progress-here) 18%, transparent)', flex: 'none', margin: '0 -2px' }} />}
      {dot === 'ahead' && <span style={{ width: 9, height: 9, borderRadius: '50%', border: '1.5px solid var(--line-strong)', flex: 'none' }} />}
      <div style={{ flex: 1 }}>
        <div className="ff-cjk-text" style={{ fontSize: 17, color: muted ? 'var(--text-muted)' : 'var(--text-title)' }}>{title}</div>
        <div className="ff-cjk-ui" style={{ fontSize: 12, color: metaColor ?? 'var(--text-muted)', marginTop: 2 }}>{meta}</div>
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-faint)' }}>{num}</span>
    </div>
  )
}

function GuideFigure({ caption }: { caption: string }) {
  return (
    <div style={{ width: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <svg width={64} height={96} viewBox="0 0 64 96" fill="none" stroke="var(--ink-700)" strokeWidth={2.2} strokeLinecap="round">
        <circle cx={32} cy={14} r={9} />
        <path d="M32 23v30M32 32l-16 10M32 32l16 10M32 53l-10 28M32 53l10 28" />
      </svg>
      <p className="ff-cjk-text" style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--text-muted)', textAlign: 'center' }}>{caption}</p>
    </div>
  )
}
