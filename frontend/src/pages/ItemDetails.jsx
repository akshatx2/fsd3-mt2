
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getItem, updateItem, deleteItem } from '../services/item.service'
import StatusBadge from '../components/StatusBadge'

function ItemDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [item, setItem] = useState(null)

  useEffect(() => {
    getItem(id).then(data => setItem(data._id ? data : null))
  }, [id])

  const changeStatus = async (status) => {
    const result = await updateItem(id, { status })
    if (result.item) setItem(result.item)
  }

  const removeItem = async () => {
    if (window.confirm('Delete this report?')) {
      await deleteItem(id)
      navigate('/browse')
    }
  }

  if (!item) return <p>Loading item...</p>

  return (
    <div className="item-card">
      <h1>{item.itemName}</h1>
      <p>{item.description}</p>
      <p>Type: {item.reportType}</p>
      <p>Category: {item.category}</p>
      <p>Location: {item.location}</p>
      <p>Student: {item.studentName}</p>
      <p>Roll Number: {item.rollNumber}</p>
      <p>Email: {item.contactEmail}</p>
      <StatusBadge status={item.status} />

      <h3>Update Status</h3>
      <button onClick={() => changeStatus('Claimed')}>Mark Claimed</button>
      <button onClick={() => changeStatus('Returned')}>Mark Returned</button>
      <button onClick={removeItem}>Delete Report</button>
    </div>
  )
}

export default ItemDetails
