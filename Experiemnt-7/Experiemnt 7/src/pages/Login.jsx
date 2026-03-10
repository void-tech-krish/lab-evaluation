import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        login();
        // Redirect to contact page after login
        navigate('/contact');
    };

    if (isAuthenticated) {
        return (
            <div className="page-container">
                <h2>You are already logged in.</h2>
                <button onClick={() => navigate('/contact')} className="btn-primary">Go to Protected Page</button>
            </div>
        );
    }

    return (
        <div className="page-container">
            <h2>Login Page</h2>
            <p>Please login to access protected routes.</p>

            <form onSubmit={handleLogin} style={{ maxWidth: '300px', margin: '20px auto' }}>
                <div className="form-group">
                    <label>Username</label>
                    <input type="text" placeholder="Enter any username" required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" placeholder="Enter any password" required />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%' }}>Login</button>
            </form>
        </div>
    );
};

export default Login;
