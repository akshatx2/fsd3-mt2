
import { useEffect, useState } from 'react'
import { getItems } from '../services/item.service'
import ItemList from '../components/ItemList'

function BrowseItems() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    getItems().then(setItems)
  }, [])

  const filtered = items.filter(item =>
    item.itemName.toLowerCase().includes(search.toLowerCase()) &&
    (!type || item.reportType === type) &&
    (!category || item.category === category)
  )

  return (
    <div>
      <h1>Browse Reports</h1>

      <input placeholder="Search item name..." value={search} onChange={e => setSearch(e.target.value)} />

      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="">All Types</option>
        <option>Lost</option>
        <option>Found</option>
      </select>

      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'].map(x => <option key={x}>{x}</option>)}
      </select>

      <ItemList items={filtered} />
    </div>
  )
}

export default BrowseItems
