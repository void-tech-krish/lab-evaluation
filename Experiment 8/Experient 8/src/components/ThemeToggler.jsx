import React, { useContext, useEffect, useRef } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

const ThemeToggler = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const renderCount = useRef(0);

    useEffect(() => {
        renderCount.current += 1;
    });

    return (
        <div className={`card ${theme}`}>
            <h3>Theme Component</h3>
            <p>Render Count: {renderCount.current}</p>
            <p>Current Theme: {theme}</p>
            <button onClick={toggleTheme} className="btn">Toggle Theme</button>
        </div>
    );
};

export default ThemeToggler;
