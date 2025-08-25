const express = require('express');
const router = express.Router();
const { register, login, adminLogin, getAllUsers, deleteUser } = require('../controller/authController');
const { verifyToken, verifyAdmin } = require('../utility/auth');

// Auth routes
router.post('/adminLogin', adminLogin);
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/profile', verifyToken, (req, res) => {
  res.json({ message: "User profile", user: req.user });
});
router.get('/users', verifyAdmin, getAllUsers);
router.delete('/users/:id', verifyAdmin, deleteUser);

module.exports = router;
