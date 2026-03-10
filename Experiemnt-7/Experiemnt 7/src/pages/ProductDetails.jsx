import React from 'react';
import { useParams, Link, Outlet } from 'react-router-dom';

const mockProducts = {
    1: { name: 'Wireless Headset', description: 'High quality wireless sound.' },
    2: { name: 'Mechanical Keyboard', description: 'Tactile switches for best typing.' },
    3: { name: 'Gaming Mouse', description: 'High precision tracking.' }
};

const ProductDetails = () => {
    const { id } = useParams();
    const product = mockProducts[id];

    if (!product) {
        return <div className="page-container"><h2>Product not found</h2></div>;
    }

    return (
        <div className="page-container">
            <h2>{product.name}</h2>
            <p>{product.description}</p>

            <div style={{ marginTop: '20px' }}>
                <Link to={`/products/${id}/reviews`} className="btn-secondary">View Reviews</Link>
            </div>

            {/* Nested routes will render here */}
            <div className="nested-route-container">
                <Outlet />
            </div>

            <div style={{ marginTop: '20px' }}>
                <Link to="/products" className="btn-secondary">Back to Products</Link>
            </div>
        </div>
    );
};

export default ProductDetails;
