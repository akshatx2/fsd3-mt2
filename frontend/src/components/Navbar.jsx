
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Campus Lost & Found</h2>
      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/browse">Browse Items</Link>
        <Link to="/report">Report Item</Link>
      </div>
    </nav>
  )
}

export default Navbar
