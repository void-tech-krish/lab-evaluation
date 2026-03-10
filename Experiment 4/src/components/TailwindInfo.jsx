import React from 'react';

const TailwindInfo = () => {
    return (
        <div className="border border-gray-400 p-4 mt-8">
            <div className="mb-4">
                <h3 className="text-lg font-bold border-b border-gray-400 pb-2">
                    Why Tailwind CSS?
                </h3>
            </div>

            <p className="mb-4 text-sm">
                In this experiment, we applied Tailwind CSS to understand the engineering advantages of using an utility-first CSS framework over traditional CSS approaches.
            </p>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="border border-gray-300 p-2">
                    <h4 className="font-bold mb-2">1. Speed</h4>
                    <p className="text-sm">
                        Developers can style elements rapidly without switching context between JSX and CSS files. Co-locating styles with markup allows for significantly faster iteration to design UI.
                    </p>
                </div>

                <div className="border border-gray-300 p-2">
                    <h4 className="font-bold mb-2">2. Consistency</h4>
                    <p className="text-sm">
                        Tailwind forces developers to use a predefined design system (colors, spacing, typography). This constraints-based approach ensures design consistency across the entire application geometry.
                    </p>
                </div>

                <div className="border border-gray-300 p-2">
                    <h4 className="font-bold mb-2">3. Scalability</h4>
                    <p className="text-sm">
                        Traditional custom CSS grows linearly (or faster) with the project size. Tailwind scales efficiently by generating a minimal production stylesheet parsing only the utility classes actually used.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TailwindInfo;
