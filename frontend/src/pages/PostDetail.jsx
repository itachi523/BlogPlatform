import { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiTrash2, FiEdit2, FiMessageSquare } from 'react-icons/fi';

const PostDetail = () => {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [commentContent, setCommentContent] = useState('');
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPostAndComments = async () => {
            try {
                const postRes = await axios.get(`http://localhost:5000/api/posts/${id}`);
                setPost(postRes.data);
                const commentsRes = await axios.get(`http://localhost:5000/api/comments/post/${id}`);
                setComments(commentsRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchPostAndComments();
    }, [id]);

    const handleDeletePost = async () => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            try {
                await axios.delete(`http://localhost:5000/api/posts/${id}`, {
                    headers: { 'x-auth-token': localStorage.getItem('auth-token') }
                });
                navigate('/');
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`http://localhost:5000/api/comments/post/${id}`, 
                { content: commentContent },
                { headers: { 'x-auth-token': localStorage.getItem('auth-token') } }
            );
            setComments([...comments, res.data]);
            setCommentContent('');
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (window.confirm('Delete comment?')) {
            try {
                await axios.delete(`http://localhost:5000/api/comments/${commentId}`, {
                    headers: { 'x-auth-token': localStorage.getItem('auth-token') }
                });
                setComments(comments.filter(c => c._id !== commentId));
            } catch (err) {
                console.error(err);
            }
        }
    };

    if (!post) return <div className="container main-content" style={{textAlign:'center'}}>Loading...</div>;

    return (
        <div className="container main-content">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="post-detail"
            >
                <div className="post-header">
                    <h1 className="post-title">{post.title}</h1>
                    <div className="post-meta">
                        <span>By {post.author.username}</span>
                        <span style={{color: 'var(--secondary)'}}>
                            {Math.ceil(post.content.split(/\s+/).length / 200)} min read
                        </span>
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                </div>
                
                <div className="post-content">
                    {post.content}
                </div>
                
                {user && post.author._id === user.id && (
                    <div className="post-actions">
                        <Link to={`/edit/${post._id}`} className="btn btn-secondary">
                            <FiEdit2 /> Edit
                        </Link>
                        <button onClick={handleDeletePost} className="btn btn-danger">
                            <FiTrash2 /> Delete
                        </button>
                    </div>
                )}
            </motion.div>
            
            <div className="comments-section">
                <h3><FiMessageSquare style={{display:'inline', marginRight:'8px'}} /> Comments ({comments.length})</h3>
                
                {user ? (
                    <form onSubmit={handleCommentSubmit} style={{ marginTop: '20px' }}>
                        <div className="form-group">
                            <textarea 
                                className="form-control" 
                                rows="3" 
                                placeholder="Add a comment..." 
                                value={commentContent}
                                onChange={(e) => setCommentContent(e.target.value)}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">Post Comment</button>
                    </form>
                ) : (
                    <p style={{ marginTop: '20px', color: '#94a3b8' }}>
                        <Link to="/login">Login</Link> to post a comment.
                    </p>
                )}
                
                <div className="comment-list">
                    {comments.map((comment, index) => (
                        <motion.div 
                            key={comment._id} 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                            whileHover={{ scale: 1.01 }}
                            className="comment-item glass"
                        >
                            <div className="comment-header">
                                <span className="comment-author">{comment.author.username}</span>
                                <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="comment-body">{comment.content}</div>
                            
                            {user && (user.id === comment.author._id || user.id === post.author._id) && (
                                <button 
                                    className="delete-comment-btn" 
                                    onClick={() => handleDeleteComment(comment._id)}
                                    title="Delete comment"
                                >
                                    <FiTrash2 />
                                </button>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PostDetail;
