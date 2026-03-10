import React from 'react';

// Wrapper component demonstrates component composition
// It takes 'children' and wraps them in a stylized container
const Wrapper = ({ children, title }) => {
    return (
        <div className="max-w-4xl mx-auto my-8 border border-black">
            {title && (
                <div className="bg-gray-200 px-4 py-2 border-b border-black">
                    <h2 className="text-xl font-bold text-black">{title}</h2>
                </div>
            )}
            <div className="p-4 bg-white">
                {children}
            </div>
        </div>
    );
};

export default Wrapper;
