import Conversation from "../model/Conversation.js";
import Message from "../model/Message.js";

export const sendMessage = async (req, res, next) => {
    try {
        if (!req.body.content?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Message content is required"
            });
        }

        let conversation = await Conversation.findOne({ user: req.user._id });
        if (!conversation) {
            conversation = await Conversation.create({ user: req.user._id });
        }
        const message = await Message.create({
            conversation: conversation._id,
            sender: req.user._id,
            senderRole: req.user.role,
            content: req.body.content
        });

        conversation.lastMessage = message._id;
        conversation.lastMessageAt = message.createdAt;
        await conversation.save();

        return res.status(200).json({
            success: true,
            message: "Message created successfully",
            conversationId: message.conversation,
            data: message
        })
    } catch (err) {
        next(err);
    }
}


//user view all messages that belongs to the user
export const viewMessage = async (req, res, next) => {
    try {
        const conversation = await Conversation.findOne({ user: req.user._id });

        if (!conversation) {
            return res.status(409).json({ message: "No conversation found, Please initiate one" })
        }

        const message = await Message.find({ conversation: conversation._id });
        if (!message) {
            return res.status(409).json({ message: "You don't have message" });
        }
        console.log(message)

        return res.status(200).json({
            sucess: true,
            message: "All messages fetched",
            data: message
        })

    } catch (err) {
        console.error(err.message);
    }
}

//admin view all conversations
export const getConversations = async (req, res, next) => {
    try {
        const conversation = await Conversation.find().populate("user", "firstname lastname").populate("lastMessage", "content senderRole")
        if (!conversation) {
            return res.status(409).json({ message: "No conversation" });
        }
        console.log(conversation);
        return res.status(200).json({
            success: true,
            message: "All conversations fetched",
            data: conversation
        })
    } catch (err) {
        console.erorr(err.message)
    }
}

// admin get user message

export const getConversation = async (req, res, next) => {
    try {
        const conversation = await Conversation.find({ _id: req.params.id })
        if (!conversation) {
            return res.status(409).json({ message: "Conversation not found" });
        }
        const message = await Message.find({ conversation: conversation._id });
        if (!message) {
            return res.status(409).json({ message: "Message not found" })
        }


        return res.status(200).json({
            sucess: true,
            message: "messages fetched",
            data: message
        })
    } catch (err) {
        console.error(err.message);
    }
}

export const adminReply = async (req, res, next) => {
    const { content } = req.body;
    try {
        const conversation = await Conversation.findOne({ _id: req.params.id });
        if (!conversation) {
            return res.status(409).json({ message: "No conversation" });
        }
        const message = await Message.create({
            conversation: conversation._id,
            sender: req.user._id,
            content: content,
            senderRole: req.user.role
        })
        conversation.lastMessage = message._id;
        conversation.lastMessageAt = message.createdAt;
        conversation.save();

        return res.status(200).json({
            sucess: true,
            message: "Admin replied to user message",
            data: message
        })
    } catch (err) {
        console.err(err.message)
    }
}