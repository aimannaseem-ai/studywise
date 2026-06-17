const Planner = require('../models/Planner');

const getPlannerByDate = async (req, res) => {
  try {
    const date = new Date(req.query.date || Date.now());
    const startOfDay = new Date(date); startOfDay.setHours(0,0,0,0);
    const endOfDay = new Date(date); endOfDay.setHours(23,59,59,999);
    let planner = await Planner.findOne({ user: req.user._id, date: { $gte: startOfDay, $lte: endOfDay } });
    if (!planner) planner = { slots: [], date: startOfDay };
    res.json(planner);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const savePlanner = async (req, res) => {
  const { date, slots } = req.body;
  try {
    const planDate = new Date(date);
    const startOfDay = new Date(planDate); startOfDay.setHours(0,0,0,0);
    const endOfDay = new Date(planDate); endOfDay.setHours(23,59,59,999);
    let planner = await Planner.findOne({ user: req.user._id, date: { $gte: startOfDay, $lte: endOfDay } });
    if (planner) { planner.slots = slots; await planner.save(); }
    else { planner = await Planner.create({ user: req.user._id, date: new Date(date), slots }); }
    res.json(planner);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getWeeklyPlanner = async (req, res) => {
  try {
    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    startOfWeek.setHours(0,0,0,0);
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23,59,59,999);
    const planners = await Planner.find({ user: req.user._id, date: { $gte: startOfWeek, $lte: endOfWeek } });
    res.json(planners);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

module.exports = { getPlannerByDate, savePlanner, getWeeklyPlanner };