import React, { useContext, useEffect, useRef } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const UserProfile = () => {
    const { user, login, logout } = useContext(AuthContext);
    const renderCount = useRef(0);

    useEffect(() => {
        renderCount.current += 1;
    });

    return (
        <div className="card">
            <h3>User Profile Component</h3>
            <p>Render Count: {renderCount.current}</p>
            {user ? (
                <div>
                    <p>Welcome, {user.name}!</p>
                    <button onClick={logout} className="btn">Logout</button>
                </div>
            ) : (
                <div>
                    <p>Please log in.</p>
                    <button onClick={() => login('Student')} className="btn">Login</button>
                </div>
            )}
        </div>
    );
};

export default UserProfile;
