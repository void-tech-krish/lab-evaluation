import React from 'react';

const ProfileCard = ({ name, role, status }) => {
  return (
    <div className="profile-card">
      <h2>User Profile</h2>
      <div className="profile-details">
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Role:</strong> {role}</p>
        <p><strong>Status:</strong> <span className={`status-badge ${status.toLowerCase()}`}>{status}</span></p>
      </div>
    </div>
  );
};

export default ProfileCard;
