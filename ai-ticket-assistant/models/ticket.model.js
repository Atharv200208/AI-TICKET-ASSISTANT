import mongoose from 'mongoose';

const StatusHistorySchema = new mongoose.Schema({
    from: {
        type: String,
    },
    to:{
        type: String,
        required: true,
    },
    changedBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    changedAt:{
        type: Date,
        default: Date.now,
    },
    note:{
        type: String,   
    }
})

const ticketSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
    },
    description:{
        type: String,
        required: true,
    },
    status:{
        type: String,
        default: "open",
        enum:["open", "in-progress", "closed"]
    },
    moderatorApproved:{
        type: Boolean,
        default: false,
    },
    statusHistory:[StatusHistorySchema],
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    assignedTo:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
    priority:{
        type: String,
        default: "medium",
        enum:["low", "medium", "high"]
    },
    deadline:{
        type: Date,
    },
    helpfulNotes:{
        type: [String],
        default: [],
    },
    relatedSkills:{
        type: [String],
        default: [],
    },
    createdAt:{
        type: Date,
        default: Date.now,
    },
})

export const Ticket = mongoose.model('Ticket', ticketSchema);
