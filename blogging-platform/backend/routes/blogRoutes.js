const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, blogController.createBlog);
router.get('/', blogController.getBlogs);
// Add more routes for update, delete, comments etc.

module.exports = router;
