const API = `${
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
}/items`

// Get all items
export const getItems = async () => {
  const res = await fetch(API)
  return res.json()
}

// Get one item
export const getItem = async id => {
  const res = await fetch(`${API}/${id}`)
  return res.json()
}

// Create item
export const createItem = async data => {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  return res.json()
}

// Update item
export const updateItem = async (id, data) => {
  const res = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  return res.json()
}

// Delete item
export const deleteItem = async id => {
  const res = await fetch(`${API}/${id}`, {
    method: 'DELETE'
  })
  return res.json()
}
