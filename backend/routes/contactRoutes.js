const express = require('express');
const router = express.Router();
const { submitMessage, getAllMessages, cancelMessage } = require('../controllers/contactController');

router.post('/', submitMessage);
router.get('/all', getAllMessages);
router.delete("/:id", cancelMessage);

module.exports = router;
