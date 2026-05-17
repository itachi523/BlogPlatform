import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLoggedIn = async () => {
            let token = localStorage.getItem('auth-token');
            if (token === null) {
                localStorage.setItem('auth-token', '');
                token = '';
            }
            if (token) {
                try {
                    const decoded = JSON.parse(atob(token.split('.')[1]));
                    if (decoded.exp * 1000 > Date.now()) {
                        const userStr = localStorage.getItem('auth-user');
                        if (userStr) setUser(JSON.parse(userStr));
                    } else {
                        localStorage.removeItem('auth-token');
                        localStorage.removeItem('auth-user');
                    }
                } catch (err) {
                    console.error(err);
                }
            }
            setLoading(false);
        };
        checkLoggedIn();
    }, []);

    const login = (userData, token) => {
        localStorage.setItem('auth-token', token);
        localStorage.setItem('auth-user', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('auth-token');
        localStorage.removeItem('auth-user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
