const express = require('express');
const { saveBlog , getAllBlogs} = require('../controllers/blogController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/create', authMiddleware, saveBlog);
router.get('/all', authMiddleware, getAllBlogs);

module.exports = router;
