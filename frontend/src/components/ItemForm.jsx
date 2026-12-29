
function ItemForm({ form, handleChange, handleSubmit }) {
  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <input
        name="itemName"
        placeholder="Item Name"
        value={form.itemName}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
      />

      <select name="reportType" value={form.reportType} onChange={handleChange}>
        <option>Lost</option>
        <option>Found</option>
      </select>

      <select name="category" value={form.category} onChange={handleChange}>
        {['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'].map(x => (
          <option key={x}>{x}</option>
        ))}
      </select>

      <input
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        required
      />

      <label>Report Date</label>
      <input
        type="date"
        name="reportDate"
        value={form.reportDate}
        onChange={handleChange}
        required
      />

      <input
        name="studentName"
        placeholder="Student Name"
        value={form.studentName}
        onChange={handleChange}
        required
      />

      <input
        name="rollNumber"
        placeholder="Roll Number"
        value={form.rollNumber}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="contactEmail"
        placeholder="Contact Email"
        value={form.contactEmail}
        onChange={handleChange}
        required
      />

      <button type="submit">Submit Report</button>
    </form>
  )
}

export default ItemForm
