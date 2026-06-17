const Note = require('../models/Note');

const getNotes = async (req, res) => {
  try {
    const keyword = req.query.search
      ? { $or: [{ title: { $regex: req.query.search, $options: 'i' } }, { content: { $regex: req.query.search, $options: 'i' } }] }
      : {};
    const notes = await Note.find({ user: req.user._id, ...keyword }).sort({ updatedAt: -1 });
    res.json(notes);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const createNote = async (req, res) => {
  const { title, content, subject, tags } = req.body;
  try {
    const note = await Note.create({ user: req.user._id, title, content, subject, tags });
    res.status(201).json(note);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    if (note.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });
    const updatedNote = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedNote);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    if (note.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });
    await note.deleteOne();
    res.json({ message: 'Note removed' });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

module.exports = { getNotes, createNote, updateNote, deleteNote };