import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FiEdit3, FiLogOut, FiUser, FiLogIn, FiUserPlus } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <motion.nav 
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="navbar glass"
        >
            <div className="container">
                <Link to="/" className="nav-brand">BlogPlatform</Link>
                <div className="nav-links">
                    {user ? (
                        <>
                            <span className="nav-link"><FiUser style={{display:'inline', marginRight:'5px'}} />{user.username}</span>
                            <Link to="/create" className="btn btn-primary"><FiEdit3 /> Write</Link>
                            <button onClick={handleLogout} className="btn btn-secondary"><FiLogOut /> Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-secondary"><FiLogIn /> Login</Link>
                            <Link to="/register" className="btn btn-primary"><FiUserPlus /> Register</Link>
                        </>
                    )}
                </div>
            </div>
        </motion.nav>
    );
};
export default Navbar;
