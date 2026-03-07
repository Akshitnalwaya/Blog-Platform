const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { requireAuth } = require('../middleware/authMiddleware');

// Public routes
router.get('/posts', postController.getAllPosts);
router.get('/posts/:id', postController.getPost);

// Protected routes (require authentication)
router.post('/posts', requireAuth, postController.createPost);
router.put('/posts/:id', requireAuth, postController.updatePost);
router.delete('/posts/:id', requireAuth, postController.deletePost);

module.exports = router;
