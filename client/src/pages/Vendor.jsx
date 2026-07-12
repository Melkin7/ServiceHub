import { useAuth } from '../context/AuthContext'

export default function Vendor() {
  const { user } = useAuth()

  return (
    <main className="page-shell">
      <section className="card">
        <h1>Vendor Page</h1>
        <p>Only vendor users should see this page.</p>
        <p>Current role: {user?.role}</p>
      </section>
    </main>
  )
}