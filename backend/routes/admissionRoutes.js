const express = require('express');
const router = express.Router();
const { createAdmission, getAllAdmissions } = require('../controllers/admissionController');

router.post('/apply', createAdmission);
router.get('/all', getAllAdmissions);

module.exports = router;
