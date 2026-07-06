import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState(null)

  const fetchStats = async () => {
    try {
      // Notice we are fetching from /api/stats. 
      // The Nginx Gateway will route this to the Backend container!
      const response = await fetch('/api/stats')
      if (!response.ok) throw new Error('Network response was not ok')
      const data = await response.json()
      setStats(data)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  return (
    <div className="App">
      <h1>🚀 Modern Microservices Stack</h1>
      <div className="card">
        {error ? (
          <p style={{color: 'red'}}>Error: {error}</p>
        ) : !stats ? (
          <p>Loading data from backend...</p>
        ) : (
          <div>
            <p><strong>Message:</strong> {stats.message}</p>
            <p><strong>Redis Page Views:</strong> {stats.redis_visits}</p>
            <p><strong>Postgres DB Time:</strong> {new Date(stats.postgres_time).toLocaleString()}</p>
          </div>
        )}
        <br/>
        <button onClick={fetchStats}>Refresh Data</button>
      </div>
      <p className="read-the-docs">
        Traffic Flow: Browser ➔ Nginx Gateway ➔ Node.js API ➔ Postgres & Redis
      </p>
    </div>
  )
}

export default App
