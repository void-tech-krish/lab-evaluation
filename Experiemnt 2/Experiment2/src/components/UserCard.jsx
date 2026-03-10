import React from 'react';

// Example of ES6+ features: destructuring props
const UserCard = ({ user }) => {
    // Destructuring object properties
    const { name, email, role } = user;

    return (
        <div className="user-card">
            <h2>{name}</h2>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Role:</strong> {role}</p>
        </div>
    );
};

// Example of ES6 module pattern: default export
export default UserCard;
