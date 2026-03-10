import React from 'react';
import { useParams } from 'react-router-dom';

const ProductReviews = () => {
    const { id } = useParams();

    // Mock reviews for demonstration
    return (
        <div className="reviews-section" style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px', marginTop: '15px' }}>
            <h3>Customer Reviews for Product {id}</h3>
            <div style={{ marginBottom: '10px', paddingBottom: '10px', borderBottom: '1px solid #eee' }}>
                <strong>User A:</strong>
                <p>Great product! Highly recommend.</p>
            </div>
            <div>
                <strong>User B:</strong>
                <p>It's okay, but could be better.</p>
            </div>
        </div>
    );
};

export default ProductReviews;
