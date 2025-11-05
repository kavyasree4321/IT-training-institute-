const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');



module.exports = router;


router.post('/signup', authController.signup);
router.post('/login', authController.login);
router.post("/logout", (req, res) => {
  // Just return success (no session/token to destroy)
  return res.status(200).json({ message: "Logged out successfully" });
});

module.exports = router;
