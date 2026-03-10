import React from 'react';

const StatusPanel = ({ currentStatus, currentRole, onStatusChange, onRoleChange }) => {
    return (
        <div className="status-panel">
            <h2>Update Details</h2>

            <div className="control-group">
                <label htmlFor="role-select">Update Role:</label>
                <select
                    id="role-select"
                    value={currentRole}
                    onChange={(e) => onRoleChange(e.target.value)}
                >
                    <option value="Software Engineer">Software Engineer</option>
                    <option value="Product Manager">Product Manager</option>
                    <option value="Designer">Designer</option>
                </select>
            </div>

            <div className="control-group">
                <label htmlFor="status-select">Update Status:</label>
                <select
                    id="status-select"
                    value={currentStatus}
                    onChange={(e) => onStatusChange(e.target.value)}
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Busy">Busy</option>
                </select>
            </div>
        </div>
    );
};

export default StatusPanel;
