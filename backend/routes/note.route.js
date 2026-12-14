import { Router } from 'express';
import upload from '../controllers/upload.js';
import protect from '../middleware/auth.middleware.js';
import role from '../middleware/role.middleware.js';
import { createNote, getAllNotes, getOneNote, updateNote, deleteNote } from '../controllers/note.controller.js';

const noteRouter = Router();

noteRouter.post("/create-note", protect, role("user"), upload.single("image"), createNote)
noteRouter.get("/my-notes", protect, role("user"), getAllNotes)
noteRouter.get("/my-note/:id", protect, role("user"), getOneNote)
noteRouter.put("/update-note/:id", protect, role("user"), updateNote)
noteRouter.delete("/delete-note/:id", protect, role("user"), deleteNote)

export default noteRouter;          