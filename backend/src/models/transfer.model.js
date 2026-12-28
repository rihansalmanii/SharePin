import {mongoose, Schema} from "mongoose"

const transferSchema = new Schema({
    code: {
        type: String,
        required: true,
        unique: true
    },
    originalName: {
        type: String,
        required: true
    },
    fileSize: {
        type: Number,
        required: true
    },
    fileKey: {
        type: String,
        required: true
    },
    fileType: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["waiting", "claimed", "completed", "deleting"],
        default: "waiting",
        required: true
    },
    connectionExpiresAt: {
        type: Date,
        required: true
    },
    downloadExpiresAt: {
        type: Date,
        default: null
    }
}, { timestamps: true })

export const Transfer = mongoose.model("Transfer", transferSchema)

