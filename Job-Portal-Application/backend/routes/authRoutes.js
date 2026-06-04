const express = require('express');
const router = express.Router();
const { register, login, logout } = require('../controllers/authController');

router.get('/register', (req, res) => res.render('auth/register', { error: null, formData: {} }));
router.post('/register', register);

router.get('/login', (req, res) => res.render('auth/login', { error: null }));
router.post('/login', login);

router.get('/status', (req, res) => {
    if (req.session.user) {
        res.json({ success: true, user: req.session.user });
    } else {
        res.json({ success: false, user: null });
    }
});

router.get('/logout', logout);

module.exports = router;
