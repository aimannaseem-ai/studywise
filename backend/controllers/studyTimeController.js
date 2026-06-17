const StudyTime = require('../models/StudyTime');
const User = require('../models/User');

const logStudyTime = async (req, res) => {
  const { subject, duration, notes } = req.body;
  try {
    const session = await StudyTime.create({ user: req.user._id, subject, duration, notes });
    const user = await User.findById(req.user._id);
    user.totalStudyHours = (user.totalStudyHours || 0) + duration / 60;
    const today = new Date(); today.setHours(0,0,0,0);
    const lastDate = user.lastStudyDate ? new Date(user.lastStudyDate) : null;
    if (lastDate) {
      lastDate.setHours(0,0,0,0);
      const diff = (today - lastDate) / (1000 * 60 * 60 * 24);
      if (diff === 1) user.streak += 1;
      else if (diff > 1) user.streak = 1;
    } else { user.streak = 1; }
    user.lastStudyDate = new Date();
    await user.save();
    res.status(201).json(session);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getStudySessions = async (req, res) => {
  try {
    const sessions = await StudyTime.find({ user: req.user._id }).sort({ date: -1 }).limit(30);
    res.json(sessions);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getStudyStats = async (req, res) => {
  try {
    const sessions = await StudyTime.find({ user: req.user._id });
    const totalMinutes = sessions.reduce((acc, s) => acc + s.duration, 0);
    const bySubject = {};
    sessions.forEach((s) => { bySubject[s.subject] = (bySubject[s.subject] || 0) + s.duration; });
    res.json({ totalMinutes, bySubject, sessionCount: sessions.length });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

module.exports = { logStudyTime, getStudySessions, getStudyStats };