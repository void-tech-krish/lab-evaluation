import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="nav-brand">SPA Routing</div>
            <ul className="nav-links">
                <li>
                    <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/products" className={({ isActive }) => isActive ? 'active' : ''}>
                        Products
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>
                        Contact (Protected)
                    </NavLink>
                </li>
            </ul>
            <div className="nav-auth">
                {isAuthenticated ? (
                    <button onClick={handleLogout} className="btn-logout">Logout</button>
                ) : (
                    <NavLink to="/login" className="btn-login">Login</NavLink>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
