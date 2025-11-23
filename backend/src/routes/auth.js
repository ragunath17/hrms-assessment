const express = require('express');
const router = express.Router();
const { registerOrganisation, login } = require('../controllers/authController');

router.post('/register', registerOrganisation); // POST /api/auth/register
router.post('/login', login);                   // POST /api/auth/login

module.exports = router;
