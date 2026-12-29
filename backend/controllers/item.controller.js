import Item from '../models/Item.js'

// CREATE item
export const createItem = async (req, res) => {
  try {
    const item = await Item.create(req.body)

    res.status(201).json({
      message: 'Item reported successfully',
      item
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// GET all items
export const getAllItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 })

    res.status(200).json(items)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET single item
export const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)

    if (!item) {
      return res.status(404).json({ message: 'Item not found' })
    }

    res.status(200).json(item)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// UPDATE item
export const updateItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })

    if (!item) {
      return res.status(404).json({ message: 'Item not found' })
    }

    res.status(200).json({
      message: 'Item updated successfully',
      item
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// DELETE item
export const deleteItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id)

    if (!item) {
      return res.status(404).json({ message: 'Item not found' })
    }

    res.status(200).json({ message: 'Item deleted successfully' })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}
