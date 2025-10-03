const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true }, // for grid
    whatIsCourse: { type: String, required: true },
    courseFee: { type: String, required: true },
    careerOpportunity: { type: String, required: true },
    intake: { type: String, required: true },
    duration: { type: String, required: true },
    examination: { type: String, required: true },
    location: { type: String, required: true },
    certification: { type: String, required: true },
    imageUrl: { type: String }, // uploaded image path
    tags: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', CourseSchema);
