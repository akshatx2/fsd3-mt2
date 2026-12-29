import Item from '../models/Item.js'

export const getDashboardStats = async (req, res) => {
  try {
    const total = await Item.countDocuments()
    const lost = await Item.countDocuments({ reportType: 'Lost' })
    const found = await Item.countDocuments({ reportType: 'Found' })
    const open = await Item.countDocuments({ status: 'Open' })
    const returned = await Item.countDocuments({ status: 'Returned' })

    res.status(200).json({
      total,
      lost,
      found,
      open,
      returned
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
