import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div style={{ padding: 48, fontFamily: 'sans-serif' }}>
      <h1>网球初学者学习应用</h1>
      <p>
        <Link to="/baseline">底线 · Baseline 交互原型 →</Link>
      </p>
    </div>
  )
}
