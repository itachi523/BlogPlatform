import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';

const EditPost = () => {
    const { id } = useParams();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/posts/${id}`);
                setTitle(res.data.title);
                setContent(res.data.content);
                if (user && res.data.author._id !== user.id) {
                    navigate('/'); // Redirect if not author
                }
            } catch (err) {
                console.error(err);
            }
        };
        fetchPost();
    }, [id, user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:5000/api/posts/${id}`, 
                { title, content },
                { headers: { 'x-auth-token': localStorage.getItem('auth-token') } }
            );
            navigate(`/post/${id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update post');
        }
    };

    return (
        <div className="container main-content">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ maxWidth: '800px', margin: '0 auto' }}
            >
                <div className="page-header">
                    <h1>Edit Post</h1>
                </div>
                {error && <div className="error-message">{error}</div>}
                
                <form onSubmit={handleSubmit} className="glass" style={{ padding: '30px' }}>
                    <div className="form-group">
                        <label className="form-label">Title</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Content</label>
                        <textarea 
                            className="form-control" 
                            rows="10"
                            value={content} 
                            onChange={(e) => setContent(e.target.value)} 
                            required 
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '15px', fontSize: '1.1rem' }}>
                        Update Post
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default EditPost;
