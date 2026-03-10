import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h2>Welcome to Premium Discoveries</h2>
            <p style={{ marginBottom: '2rem' }}>Find the best products curated just for you.</p>
            <Link
                to="/products"
                style={{
                    padding: '0.8rem 1.5rem',
                    background: '#0a0a0a',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '4px',
                    fontWeight: 'bold'
                }}
            >
                Browse Products
            </Link>
        </div>
    );
};

export default HomePage;
