const postModel = require('../models/postModel');

const getAllPosts = (req, res) => {
    try {
        const posts = postModel.getAllPosts();
        res.json({ success: true, data: posts });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching posts' });
    }
};

const getPost = (req, res) => {
    try {
        const post = postModel.getPostById(req.params.id);

        if (!post) {
            return res.status(404).json({ success: false, message: 'Post not found' });
        }

        res.json({ success: true, data: post });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching post' });
    }
};

const createPost = (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({ success: false, message: 'Title and content are required' });
        }

        const newPost = postModel.createPost({
            title,
            content,
            author: req.session.user?.username || 'Admin'
        });

        res.status(201).json({ success: true, data: newPost });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating post' });
    }
};

const updatePost = (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title && !content) {
            return res.status(400).json({ success: false, message: 'Title or content is required' });
        }

        const updatedPost = postModel.updatePost(req.params.id, { title, content });

        if (!updatedPost) {
            return res.status(404).json({ success: false, message: 'Post not found' });
        }

        res.json({ success: true, data: updatedPost });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating post' });
    }
};

const deletePost = (req, res) => {
    try {
        const deleted = postModel.deletePost(req.params.id);

        if (!deleted) {
            return res.status(404).json({ success: false, message: 'Post not found' });
        }

        res.json({ success: true, message: 'Post deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting post' });
    }
};

module.exports = {
    getAllPosts,
    getPost,
    createPost,
    updatePost,
    deletePost
};
