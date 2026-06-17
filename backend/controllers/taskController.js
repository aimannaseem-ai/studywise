const Task = require('../models/Task');
const User = require('../models/User');

const getTasks = async (req, res) => {
  try {
    const keyword = req.query.search ? { title: { $regex: req.query.search, $options: 'i' } } : {};
    const tasks = await Task.find({ user: req.user._id, ...keyword }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const createTask = async (req, res) => {
  const { title, subject, description, deadline, priority } = req.body;
  try {
    const task = await Task.create({ user: req.user._id, title, subject, description, deadline, priority });
    await User.findByIdAndUpdate(req.user._id, {
      $push: { notifications: { message: `New task created: "${title}"` } },
    });
    res.status(201).json(task);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (req.body.status === 'completed') {
      await User.findByIdAndUpdate(req.user._id, {
        $push: { notifications: { message: `Task completed: "${task.title}" 🎉` } },
      });
    }
    res.json(updatedTask);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });
    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getTaskStats = async (req, res) => {
  try {
    const total = await Task.countDocuments({ user: req.user._id });
    const completed = await Task.countDocuments({ user: req.user._id, status: 'completed' });
    const pending = await Task.countDocuments({ user: req.user._id, status: 'pending' });
    const inProgress = await Task.countDocuments({ user: req.user._id, status: 'in-progress' });
    res.json({ total, completed, pending, inProgress });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

module.exports = { getTasks, createTask, updateTask, deleteTask, getTaskStats };