// Auth routes: login, register (admin), and profile.
const express = require('express');
const { login, register, me } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/login', login);
router.post('/register', protect(['ADMIN']), register);
router.get('/me', protect(['ADMIN', 'EMPLOYEE']), me);

module.exports = router;
