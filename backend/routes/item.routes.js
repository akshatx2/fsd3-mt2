import express from 'express'

import {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem
} from '../controllers/item.controller.js'

const router = express.Router()

// Create a report
router.post('/', createItem)

// Get all reports
router.get('/', getAllItems)

// Get a single report
router.get('/:id', getItemById)

// Update a report
router.put('/:id', updateItem)

// Delete a report
router.delete('/:id', deleteItem)

export default router
