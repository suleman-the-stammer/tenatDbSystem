const express = require('express');
const { createUser , loginUser } = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');
const MainDBConnectiion = require('../middleware/connectMainDb');

const router = express.Router();

router.post('/create', authMiddleware, createUser);
router.post('/login', MainDBConnectiion, loginUser);

module.exports = router;
