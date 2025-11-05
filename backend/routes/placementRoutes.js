const express = require('express');
const router = express.Router();
const { addPlacement, getAllPlacements } = require('../controllers/placementController');

router.post('/add', addPlacement);
router.get('/all', getAllPlacements);

module.exports = router;
