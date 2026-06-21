// Stick-figure pose model ported from the 底线 Baseline design prototype.
// Three keyframes (引拍 backswing → 击球 contact → 随挥 follow-through)
// for the "standard" reference swing and the "your" recorded swing.

export type Joint =
  | 'head'
  | 'neck'
  | 'chest'
  | 'pelvis'
  | 'kneeB'
  | 'ankleB'
  | 'kneeF'
  | 'ankleF'
  | 'elbow'
  | 'wrist'

export type Pose = Record<Joint, [number, number]>

export const STD: Pose[] = [
  { head: [126, 70], neck: [124, 90], chest: [120, 120], pelvis: [112, 176], kneeB: [92, 214], ankleB: [78, 288], kneeF: [132, 216], ankleF: [146, 288], elbow: [96, 138], wrist: [70, 150] },
  { head: [122, 66], neck: [121, 86], chest: [119, 118], pelvis: [114, 174], kneeB: [100, 212], ankleB: [88, 288], kneeF: [140, 214], ankleF: [158, 288], elbow: [146, 126], wrist: [182, 140] },
  { head: [118, 64], neck: [118, 84], chest: [120, 116], pelvis: [116, 174], kneeB: [108, 210], ankleB: [98, 288], kneeF: [140, 214], ankleF: [160, 288], elbow: [146, 92], wrist: [126, 62] },
]

export const YOU: Pose[] = [
  { head: [128, 72], neck: [126, 92], chest: [122, 122], pelvis: [108, 178], kneeB: [90, 214], ankleB: [76, 288], kneeF: [130, 216], ankleF: [144, 288], elbow: [102, 116], wrist: [78, 124] },
  { head: [124, 70], neck: [123, 90], chest: [122, 120], pelvis: [116, 176], kneeB: [102, 212], ankleB: [90, 288], kneeF: [146, 216], ankleF: [166, 288], elbow: [140, 134], wrist: [176, 160] },
  { head: [120, 66], neck: [120, 86], chest: [122, 118], pelvis: [118, 176], kneeB: [110, 210], ankleB: [100, 288], kneeF: [142, 214], ankleF: [162, 288], elbow: [140, 104], wrist: [120, 84] },
]

export function lerpPose(kfs: Pose[], t: number): Pose {
  const n = kfs.length - 1
  const s = Math.max(0, Math.min(1, t)) * n
  const i = Math.min(n - 1, Math.floor(s))
  const f = s - i
  const a = kfs[i]
  const b = kfs[i + 1]
  const o = {} as Pose
  for (const k of Object.keys(a) as Joint[]) {
    o[k] = [a[k][0] + (b[k][0] - a[k][0]) * f, a[k][1] + (b[k][1] - a[k][1]) * f]
  }
  return o
}

export const CHAIN_LABELS = ['蹬地', '髋', '躯干', '肩', '肘', '腕'] as const

export function chainPositions(p: Pose) {
  const mid: [number, number] = [(p.chest[0] + p.pelvis[0]) / 2, (p.chest[1] + p.pelvis[1]) / 2]
  return {
    蹬地: p.ankleF,
    髋: p.pelvis,
    躯干: mid,
    肩: p.chest,
    肘: p.elbow,
    腕: p.wrist,
  } as Record<(typeof CHAIN_LABELS)[number], [number, number]>
}
