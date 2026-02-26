import express from 'express';
import { Note } from '../models/Note.js';
import { auth } from '../middleware/AuthMiddleware.js';
const router = express.Router();
router.get('/', auth, async (req, res) => {
    const notes = await Note.find({ userId: req.user.id });
    res.json(notes);
});
router.post('/', auth, async (req, res) => {
    const note = new Note({ userId: req.user.id, content: req.body.content });
    await note.save();
    res.json(note);
});
router.delete('/:id', auth, async (req, res) => {
    await Note.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: "Deleted" });
});
export default router;