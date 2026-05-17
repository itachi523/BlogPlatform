const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Post = require('../models/Post');
const auth = require('../middleware/auth');

// Get comments for a post
router.get('/post/:postId', async (req, res) => {
    try {
        const comments = await Comment.find({ post: req.params.postId })
                                      .populate('author', 'username')
                                      .sort({ createdAt: 1 });
        res.json(comments);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add comment
router.post('/post/:postId', auth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.postId);
        if (!post) return res.status(404).json({ message: 'Post not found' });
        
        const newComment = new Comment({
            content: req.body.content,
            author: req.user.id,
            post: req.params.postId
        });
        const comment = await newComment.save();
        const populatedComment = await comment.populate('author', 'username');
        res.json(populatedComment);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete comment
router.delete('/:id', auth, async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);
        if (!comment) return res.status(404).json({ message: 'Comment not found' });
        
        const post = await Post.findById(comment.post);
        if (comment.author.toString() !== req.user.id && post.author.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        
        await comment.deleteOne();
        res.json({ message: 'Comment removed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
