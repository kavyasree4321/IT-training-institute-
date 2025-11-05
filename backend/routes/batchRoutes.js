const express = require('express');
const router = express.Router();
const { createBatch, getAllBatches } = require('../controllers/batchController');

router.post('/add', createBatch);
router.get('/all', getAllBatches);

module.exports = router;
