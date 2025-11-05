const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');

router.post('/add', courseController.createCourse);
router.get('/all', courseController.getAllCourses);
router.delete('/:id', courseController.deleteCourse);
router.put('/:id', courseController.updateCourse);


module.exports = router;
