import { useState } from 'react';
import './App.css';
import ProfileCard from './components/ProfileCard';
import StatusPanel from './components/StatusPanel';

function App() {
  const [profile, setProfile] = useState({
    name: 'Prathapani Abhinov',
    role: 'Software Engineer',
    status: 'Active'
  });

  const updateStatus = (newStatus) => {
    setProfile(prev => ({ ...prev, status: newStatus }));
  };

  const updateRole = (newRole) => {
    setProfile(prev => ({ ...prev, role: newRole }));
  };

  return (
    <div className="dashboard-container">
      <h1>Profile Dashboard</h1>
      <div className="dashboard-content">
        <ProfileCard
          name={profile.name}
          role={profile.role}
          status={profile.status}
        />
        <StatusPanel
          currentStatus={profile.status}
          currentRole={profile.role}
          onStatusChange={updateStatus}
          onRoleChange={updateRole}
        />
      </div>
    </div>
  );
}

export default App;
