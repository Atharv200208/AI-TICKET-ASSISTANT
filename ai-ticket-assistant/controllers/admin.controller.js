import { Ticket } from '../models/ticket.model.js'
import asyncHandler from 'express-async-handler'
import mongoose from 'mongoose'

const ALLOWED_STATUSES = ['open', 'closed', 'in-progress']

export const changeTicketStatus = asyncHandler(async(req, res) => {
    const ticketId = req.params.id
    if (!mongoose.Types.ObjectId.isValid(ticketId)) {
        return res
            .status(400)
            .json({
                message: "Invalid ticket ID"
            })
    }

    const { status, note } = req.body
    if (!status || !ALLOWED_STATUSES.includes(status)) {
        return res
            .status(400)
            .json({
                message: "Invalid status"
            })
    }

    const ticket = await ticket.findById(ticketId)
    if (!ticket) {
        return res
            .status(404)
            .json({
                message: "Ticket not found"
            })
    }

    const prevStatus = ticket.status
    if (prevStatus === status) {
        return res
            .status(200)
            .json({
                message: "Ticket status already set"
            })
    }

    ticket.status = status
    ticket.statusHistory = ticket.statusHistory || []
    ticket.statusHistory.push({
        from: prevStatus,
        to: status,
        changedBy: req.user._id,
        changedAt: new Date(),
        note: note || "",
    })

    await ticket.populate({
        path: 'statusHistory.changedBy',
        select: 'email role'
    })

    res.json({
        message: "Status Updated Successfully",
        ticket
    })
})