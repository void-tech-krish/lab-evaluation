import React, { useState } from 'react';
import Wrapper from './components/Wrapper';
import ProfileCard from './components/ProfileCard';
import ProfileForm from './components/ProfileForm';
import TailwindInfo from './components/TailwindInfo';

function App() {
  const [profileData, setProfileData] = useState({
    name: 'Alex Developer',
    role: 'Frontend Engineer',
    posts: 42,
    followers: 1204,
    following: 380
  });

  const handleUpdateName = (newName) => {
    setProfileData(prev => ({ ...prev, name: newName }));
  };

  return (
    <div className="p-4 font-sans">

      {/* 
        COMPONENT COMPOSITION
        We compose the page using the Wrapper component, which acts as a structured container
        passing the internal layout as children to demonstrate parent-child component capabilities.
      */}
      <Wrapper title="Experiment 4: Styling & Forms">

        <div className="mb-6 border border-gray-400 p-4">
          <p className="text-black text-base">
            <strong>Welcome to the Profile Dashboard.</strong> This page demonstrates CSS Modules, Tailwind CSS,
            Component Composition, and Controlled vs Uncontrolled form inputs.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Left Column: Profile Card Styled with CSS Modules */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              CSS Modules Demo
            </h3>
            <ProfileCard
              name={profileData.name}
              role={profileData.role}
              posts={profileData.posts}
              followers={profileData.followers}
              following={profileData.following}
            />
          </div>

          {/* Right Column: Form Component Styled with Tailwind CSS */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              Tailwind CSS & Forms Demo
            </h3>
            <ProfileForm onUpdateName={handleUpdateName} />
          </div>
        </div>

        {/* Engineering Reasoning Component */}
        <TailwindInfo />

      </Wrapper>
    </div>
  );
}

export default App;
