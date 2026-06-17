const mongoose = require('mongoose');

const plannerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    slots: [
      {
        startTime: { type: String },
        endTime: { type: String },
        subject: { type: String },
        activity: { type: String },
        completed: { type: Boolean, default: false },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Planner', plannerSchema);