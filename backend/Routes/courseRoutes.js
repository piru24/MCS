const express = require('express');
const { createCourse, getAllCourses, getCourseById, updateCourse, deleteCourse } = require('../controllers/courseController');
const { auth, authorize } = require('../middleware/authmiddleware');
const { uploadCourseImage } = require('../middleware/uploadmiddleware');

const router = express.Router();

// Admin routes
router.post('/admin/courses', auth, authorize('admin'), uploadCourseImage.single('image'), createCourse);
router.get('/admin/courses', auth, authorize('admin'), getAllCourses);
router.get('/admin/courses/:id', auth, authorize('admin'), getCourseById);
router.put('/admin/courses/:id', auth, authorize('admin'), uploadCourseImage.single('image'), updateCourse);
router.delete('/admin/courses/:id', auth, authorize('admin'), deleteCourse);

// Public routes
router.get('/courses', getAllCourses);
router.get('/courses/:id', getCourseById);

module.exports = router;
