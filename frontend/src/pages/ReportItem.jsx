
import { useState } from 'react'
import { createItem } from '../services/item.service'
import { useNavigate } from 'react-router-dom'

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
      <form className="item-form" onSubmit={handleSubmit}>
        <input name="itemName" placeholder="Item Name" value={form.itemName} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />

        <select name="reportType" value={form.reportType} onChange={handleChange}>
          <option>Lost</option>
          <option>Found</option>
        </select>

        <select name="category" value={form.category} onChange={handleChange}>
          {['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'].map(x => <option key={x}>{x}</option>)}
        </select>

        <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
        <label>Report Date</label>
        <input type="date" name="reportDate" value={form.reportDate} onChange={handleChange} required />
        <input name="studentName" placeholder="Student Name" value={form.studentName} onChange={handleChange} required />
        <input name="rollNumber" placeholder="Roll Number" value={form.rollNumber} onChange={handleChange} required />
        <input type="email" name="contactEmail" placeholder="Contact Email" value={form.contactEmail} onChange={handleChange} required />

        <button type="submit">Submit Report</button>
      </form>
    </div>
  )
}

export default ReportItem
