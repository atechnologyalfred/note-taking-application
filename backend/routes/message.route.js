import express from 'express';
import protect from '../middleware/auth.middleware.js'
import role from '../middleware/role.middleware.js'
import { getConversation, getConversations, adminReply, sendMessage, viewMessage } from '../controllers/message.controller.js';
const messageRouter = express.Router();

messageRouter.post("/user/send-message", protect, role("user"), sendMessage);
messageRouter.get("/user/view-message/:id", protect, role("user"), viewMessage);
messageRouter.get("/admin/conversation/:id", protect, role("admin"), getConversation);
messageRouter.get("/admin/conversations", protect, role("admin"), getConversations);
messageRouter.post("/admin/conversations/:id/reply", protect, role("admin"), adminReply);

export default messageRouter;