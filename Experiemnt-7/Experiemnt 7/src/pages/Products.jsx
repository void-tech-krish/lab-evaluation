import React from 'react';
import { Link } from 'react-router-dom';

const mockProducts = [
    { id: 1, name: 'Wireless Headset' },
    { id: 2, name: 'Mechanical Keyboard' },
    { id: 3, name: 'Gaming Mouse' },
];

const Products = () => {
    return (
        <div className="page-container">
            <h2>Products</h2>
            <ul style={{ listStyleType: 'none', padding: 0 }}>
                {mockProducts.map((product) => (
                    <li key={product.id} style={{ margin: '10px 0' }}>
                        <Link to={`/products/${product.id}`} className="product-link">
                            {product.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Products;
