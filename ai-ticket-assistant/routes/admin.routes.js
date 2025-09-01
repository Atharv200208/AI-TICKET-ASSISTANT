import express from 'express'
import { requireRole } from '../middleware/requireRole.js'
import { authenticate } from '../middleware/auth.middleware.js'
import { changeTicketStatus } from '../controllers/admin.controller.js'

const router = express.Router()

router.patch(
    "/ticket/:id/status",
    authenticate,
    requireRole(['admin']),
    changeTicketStatus
)

export default router