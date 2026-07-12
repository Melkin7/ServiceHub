import { useAuth } from '../context/AuthContext'

export default function Admin() {
  const { user } = useAuth()

  return (
    <main className="page-shell">
      <section className="card">
        <h1>Admin Page</h1>
        <p>Only admin users should see this page.</p>
        <p>Current role: {user?.role}</p>
      </section>
    </main>
  )
}