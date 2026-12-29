
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

function ItemList({ items }) {
  if (!items.length) return <p>No reports found.</p>

  return (
    <div className="item-grid">
      {items.map(item => (
        <div className="item-card" key={item._id}>
          <h3>{item.itemName}</h3>
          <p>{item.description}</p>
          <p><b>Type:</b> {item.reportType}</p>
          <p><b>Category:</b> {item.category}</p>
          <p><b>Location:</b> {item.location}</p>
          <StatusBadge status={item.status} />
          <p><Link to={`/items/${item._id}`}>View Details</Link></p>
        </div>
      ))}
    </div>
  )
}

export default ItemList
