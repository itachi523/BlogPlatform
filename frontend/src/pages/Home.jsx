import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

const Home = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/posts');
                setPosts(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchPosts();
    }, []);

    return (
        <div className="container main-content">
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="page-header"
            >
                <h1>
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ staggerChildren: 0.05 }}
                    >
                        {"Latest Posts".split("").map((char, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05, type: 'spring' }}
                            >
                                {char}
                            </motion.span>
                        ))}
                    </motion.span>
                </h1>
            </motion.div>
            
            <div className="posts-grid">
                {posts.map((post, index) => (
                    <motion.div 
                        key={post._id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                        whileHover={{ scale: 1.03, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Link to={`/post/${post._id}`} className="post-card glass">
                            <h2 className="post-card-title">{post.title}</h2>
                            <p className="post-card-excerpt">
                                {post.content.substring(0, 150)}...
                            </p>
                            <div className="post-card-meta">
                                <span>By {post.author.username}</span>
                                <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
                                    <span style={{color: 'var(--secondary)'}}>
                                        {Math.ceil(post.content.split(/\s+/).length / 200)} min read
                                    </span>
                                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
            {posts.length === 0 && <p style={{textAlign: 'center', marginTop: '50px', color: '#94a3b8'}}>No posts yet. Be the first to write one!</p>}
        </div>
    );
};

export default Home;
