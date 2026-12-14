import { Note } from "../model/Note.js";

//CREATE NOTE 
export const createNote = async (req, res) => {
    const { title, content } = req.body;

    try {
        if (!title) {
            return res.status(400).json({
                message: "title is required"
            })
        }
        if (!content) {
            return res.status(400).json({
                message: "content is required"
            })
        }
        console.log(req.file)
        const findNote = await Note.findOne({ title });
        if (findNote) {
            return res.status(409).json({ message: "Title Already exist" })
        }
        const note = await Note.create({ title, content, image: { url: req.file?.path, public_id: req.file?.filename }, user: req.user._id })

        return res.status(201).json({
            success: true,
            message: "Note created successfully",
            data: note
        })

    } catch (err) {
        console.error(err.message);
    }
}

//GET ALL NOTES

export const getAllNotes = async (req, res) => {
    try {

        const notes = await Note.find({ user: req.user._id });
        if (!notes || notes.length === 0) {
            return res.status(404).json({
                message: "Your note is empty. Please add note"
            })
        }
        return res.status(200).json({
            sucess: true,
            message: "All notes fetched",
            count: notes.length,
            data: notes
        })
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: " Something went wrong" })
    }
}

//GET ONE NOTE

export const getOneNote = async (req, res) => {
    const { id } = req.params
    try {
        const note = await Note.findOne({ _id: id, user: req.user._id });
        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            })
        }
        return res.status(200).json({
            sucess: true,
            message: "Note fetched successfully",
            data: note
        })
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Something went wrong" })
    }
}

//UPDATE NOTE

export const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        const { id } = req.params;
        const note = await Note.findOneAndUpdate({ _id: id, user: req.user._id }, { title, content }, { runValidators: true, returnDocument: 'after' })


        if (!note) {
            return res.status(404).json({ message: "note not found" })
        }
        return res.status(200).json({
            success: true,
            message: "note updated successfully",
            data: note
        })

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Something went wrong" })
    }
}

//DELETE NOTE

export const deleteNote = async (req, res) => {
    const { id } = req.params;
    try {
        const note = await Note.findOneAndDelete({ _id: id, user: req.user._id }, { runValidators: true })
        if (!note) {
            return res.status(404).json({ message: "Note not found" })
        }
        return res.status(200).json({
            success: true,
            message: "note deleted",
            data: note
        })
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Something went wrong" })
    }
}