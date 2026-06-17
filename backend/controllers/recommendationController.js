const Task = require('../models/Task');
const StudyTime = require('../models/StudyTime');

const getRecommendations = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id });
    const sessions = await StudyTime.find({ user: req.user._id });
    const recommendations = [];
    const pending = tasks.filter((t) => t.status === 'pending');
    const highPriority = tasks.filter((t) => t.priority === 'high' && t.status !== 'completed');
    const totalMinutes = sessions.reduce((a, s) => a + s.duration, 0);
    const avgDaily = totalMinutes / 7;

    if (highPriority.length > 0) {
      recommendations.push({ type: 'urgent', icon: '🚨', title: 'High Priority Tasks Alert',
        message: `You have ${highPriority.length} high-priority task(s) pending. Focus on these first!` });
    }
    if (pending.length > 5) {
      recommendations.push({ type: 'warning', icon: '⚠️', title: 'Task Overload',
        message: `You have ${pending.length} pending tasks. Consider breaking them into smaller chunks.` });
    }
    if (avgDaily < 30) {
      recommendations.push({ type: 'info', icon: '📚', title: 'Increase Study Time',
        message: 'Studying less than 30 min/day. Try Pomodoro: 25 min study, 5 min break.' });
    } else if (avgDaily >= 120) {
      recommendations.push({ type: 'success', icon: '🌟', title: 'Great Study Habit!',
        message: 'Averaging over 2 hours per day! Remember to take breaks to avoid burnout.' });
    }
    if (sessions.length === 0) {
      recommendations.push({ type: 'info', icon: '⏱️', title: 'Start Tracking Study Time',
        message: 'Use the Study Timer to track how long you study per subject!' });
    }

    const subjectHours = {};
    sessions.forEach((s) => { subjectHours[s.subject] = (subjectHours[s.subject] || 0) + s.duration; });
    const subjects = Object.keys(subjectHours);
    if (subjects.length > 1) {
      const maxS = subjects.reduce((a, b) => subjectHours[a] > subjectHours[b] ? a : b);
      const minS = subjects.reduce((a, b) => subjectHours[a] < subjectHours[b] ? a : b);
      recommendations.push({ type: 'tip', icon: '⚖️', title: 'Balance Your Subjects',
        message: `You spend more time on "${maxS}" than "${minS}". Try to balance study time.` });
    }

    const tips = [
      'Use active recall — test yourself instead of re-reading.',
      'Spaced repetition is the most effective memorization technique.',
      'Teach what you learn — if you can explain it, you understand it.',
      'Study distraction-free. Put your phone on Do Not Disturb.',
      'Get 7–8 hours of sleep. Memory consolidation happens during sleep.',
      'Review notes within 24 hours of a lecture to boost retention by 60%.',
      'Start with the hardest task when your energy is highest.',
      'Set a specific goal for each session, not just "study math".',
    ];
    recommendations.push({ type: 'tip', icon: '💡', title: 'Study Tip of the Day',
      message: tips[Math.floor(Math.random() * tips.length)] });

    res.json(recommendations);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

module.exports = { getRecommendations };