import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user, logout } = useAuth()

  return (
    <main className="page-shell">
      <section className="card">
        <h1>Dashboard</h1>
        <p>Signed in as {user?.name} with role {user?.role}.</p>
        <div className="link-row">
          <Link to="/admin">Admin</Link>
          <Link to="/vendor">Vendor</Link>
          <Link to="/unauthorized">Unauthorized</Link>
        </div>
        <button type="button" onClick={logout}>Log out</button>
      </section>
    </main>
  )
}