
import { useEffect, useState } from 'react'
import { getDashboard } from '../services/dashboard.service'

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0, lost: 0, found: 0, open: 0, returned: 0
  })

  useEffect(() => {
    getDashboard().then(setStats)
  }, [])

  return (
    <div>
      <h1>Campus Lost & Found Dashboard</h1>
      <div className="stats">
        {Object.entries(stats).map(([key, value]) => (
          <div className="stat-card" key={key}>
            <h3>{key.toUpperCase()}</h3>
            <h2>{value}</h2>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
