import React, { useState, useRef } from 'react';

const ProfileForm = ({ onUpdateName }) => {
    // Controlled input using React state
    const [controlledName, setControlledName] = useState('');

    // Uncontrolled input using useRef
    const uncontrolledEmailRef = useRef(null);

    const handleControlledChange = (e) => {
        setControlledName(e.target.value);
    };

    const handleUpdateNameSubmit = (e) => {
        e.preventDefault();
        if (controlledName.trim()) {
            onUpdateName(controlledName);
            setControlledName('');
        }
    };

    const handleEmailSubmit = (e) => {
        e.preventDefault();
        const emailValue = uncontrolledEmailRef.current.value;
        alert(`Uncontrolled Input Value (Email): ${emailValue}`);
        uncontrolledEmailRef.current.value = '';
    };

    return (
        <div className="border border-gray-400 p-4 mt-6 md:mt-0">
            <h3 className="text-lg font-bold mb-4 border-b border-gray-400 pb-2">Edit Profile via Inputs</h3>

            <div className="space-y-8">
                {/* Controlled Input Section */}
                <section className="border border-gray-300 p-4 mb-4">
                    <h4 className="font-bold mb-2">
                        [Controlled] React State (useState)
                    </h4>
                    <p className="text-sm mb-4">
                        Current state value: <strong>{controlledName || 'Empty'}</strong>
                    </p>

                    <form onSubmit={handleUpdateNameSubmit} className="flex flex-col md:flex-row gap-2">
                        <input
                            type="text"
                            value={controlledName}
                            onChange={handleControlledChange}
                            placeholder="Update Name (Controlled)"
                            className="flex-1 border border-gray-400 px-2 py-1"
                        />
                        <button
                            type="submit"
                            className="bg-gray-200 border border-gray-400 px-4 py-1"
                        >
                            Update
                        </button>
                    </form>
                </section>

                {/* Uncontrolled Input Section */}
                <section className="border border-gray-300 p-4">
                    <h4 className="font-bold mb-2">
                        [Uncontrolled] DOM Reference (useRef)
                    </h4>
                    <p className="text-sm mb-4">
                        React is not tracking this input's value on every keystroke. It reads from the DOM reference directly on submit.
                    </p>

                    <form onSubmit={handleEmailSubmit} className="flex flex-col md:flex-row gap-2">
                        <input
                            type="email"
                            ref={uncontrolledEmailRef}
                            placeholder="Enter Email (Uncontrolled)"
                            className="flex-1 border border-gray-400 px-2 py-1"
                        />
                        <button
                            type="submit"
                            className="bg-gray-200 border border-gray-400 px-4 py-1"
                        >
                            Check Val
                        </button>
                    </form>
                </section>
            </div>
        </div>
    );
};

export default ProfileForm;
