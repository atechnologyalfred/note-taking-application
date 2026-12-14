import mongoose from 'mongoose';
const conversationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true

    },
    lastMessage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Message",
    },
    lastMessageAt: {
        type: Date,
     }
},
    {
        timestamps: true
    }
)

const Conversation = mongoose.model("Conversation", conversationSchema);
export default Conversation;