import { CHAIN_LABELS, chainPositions, type Pose } from '#/lib/pose'

type Props = {
  pose: Pose
  color: string
  width?: number
  dash?: string
}

const BONES: [keyof Pose, keyof Pose][] = [
  ['head', 'neck'],
  ['neck', 'chest'],
  ['chest', 'pelvis'],
  ['pelvis', 'kneeB'],
  ['kneeB', 'ankleB'],
  ['pelvis', 'kneeF'],
  ['kneeF', 'ankleF'],
  ['chest', 'elbow'],
  ['elbow', 'wrist'],
]

/** A single stick figure (head + skeleton + racket) drawn from a pose. */
export function PoseSkeleton({ pose, color, width = 2.5, dash }: Props) {
  const ex = pose.wrist[0] - pose.elbow[0]
  const ey = pose.wrist[1] - pose.elbow[1]
  const L = Math.hypot(ex, ey) || 1
  const ux = ex / L
  const uy = ey / L
  const cx = pose.wrist[0] + ux * 22
  const cy = pose.wrist[1] + uy * 22
  const ang = (Math.atan2(uy, ux) * 180) / Math.PI

  return (
    <g>
      <circle cx={pose.head[0]} cy={pose.head[1]} r={11} stroke={color} strokeWidth={width} fill="none" />
      {BONES.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={pose[a][0]}
          y1={pose[a][1]}
          x2={pose[b][0]}
          y2={pose[b][1]}
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={dash}
        />
      ))}
      <ellipse
        cx={cx}
        cy={cy}
        rx={14}
        ry={8.5}
        stroke={color}
        strokeWidth={width * 0.85}
        fill="none"
        transform={`rotate(${ang} ${cx} ${cy})`}
      />
    </g>
  )
}

/** Pulsing dots along the kinetic chain (蹬地→髋→躯干→肩→肘→腕), used on the 教学 screen. */
export function ChainDots({ pose }: { pose: Pose }) {
  const pos = chainPositions(pose)
  return (
    <>
      {CHAIN_LABELS.map((label, i) => (
        <circle
          key={label}
          cx={pos[label][0]}
          cy={pos[label][1]}
          r={5.5}
          fill="var(--ember-600)"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            animation: `chainPulse 2.7s var(--ease-inout) ${i * 0.42}s infinite`,
          }}
        />
      ))}
    </>
  )
}

/** SVG viewport wrapper matching the 220x300 coordinate space used by all poses. */
export function PoseSvg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 220 300" width="100%" height="100%" style={{ overflow: 'visible', display: 'block' }}>
      {children}
    </svg>
  )
}
