import { Link } from 'react-router-dom'

export default function Unauthorized() {
  return (
    <main className="page-shell">
      <section className="card">
        <h1>Unauthorized</h1>
        <p>You do not have permission to view this page.</p>
        <Link to="/dashboard">Go to dashboard</Link>
      </section>
    </main>
  )
}