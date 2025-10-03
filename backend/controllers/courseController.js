const Course = require('../models/Course');
const path = require('path');

const buildImageUrl = (req, filename) => {
  return `${req.protocol}://${req.get('host')}/uploads/courses/${filename}`;
};


exports.createCourse = async (req, res) => {
  try {
    const {
      title, shortDescription, whatIsCourse, courseFee,
      careerOpportunity, intake, duration, examination,
      location, certification, tags,
    } = req.body;

    const courseData = {
      title, shortDescription, whatIsCourse, courseFee,
      careerOpportunity, intake, duration, examination, 
      location, certification,
      tags: tags ? (Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim())) : [],
    };

    if (req.file) {
      courseData.imageUrl = buildImageUrl(req, req.file.filename);
    }

    const course = await Course.create(courseData);
    res.status(201).json({ success: true, course });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllCourses = async (req, res) => {
  try {
    
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    res.json({ success: true, course });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const updates = { ...req.body };

    if (updates.tags) {
      updates.tags = Array.isArray(updates.tags)
        ? updates.tags
        : updates.tags.split(',').map(t => t.trim());
    }

    if (req.file) {
      updates.imageUrl = buildImageUrl(req, req.file.filename);
    }

    const course = await Course.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });

    res.json({ success: true, course });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });

    res.json({ success: true, message: 'Course deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
