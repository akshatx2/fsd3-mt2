
import { useState } from 'react'
import { createItem } from '../services/item.service'
import { useNavigate } from 'react-router-dom'
import ItemForm from '../components/ItemForm'

function ReportItem() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    itemName: '',
    description: '',
    reportType: 'Lost',
    category: 'Electronics',
    location: '',
    reportDate: '',
    studentName: '',
    rollNumber: '',
    contactEmail: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = await createItem(form)

    if (result.item) {
      alert('Report submitted successfully!')
      navigate('/browse')
    } else {
      alert(result.message || 'Something went wrong')
    }
  }

  return (
    <div>
      <h1>Report Lost / Found Item</h1>
      <ItemForm
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
      />
    </div>
  )
}

export default ReportItem
