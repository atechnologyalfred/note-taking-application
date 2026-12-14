import mongoose from 'mongoose';
const messageSchema = new mongoose.Schema({
    conversation: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Conversation",
        required: true,
    },
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    content: {
        type: String,
        required: true,
        trim: true,
        maxlength: [2000, "Max words is 2000"]
    },
    senderRole: {
        type: String,
        enum: ["admin", "user"],
        required: true
    },
    readAt: {
        type: Date,
    },
    isRead: {
        type: Boolean,
        default: false
    },
},
    {
        timestamps: true
    }
)

const Message = mongoose.model("Message", messageSchema)
export default Message;