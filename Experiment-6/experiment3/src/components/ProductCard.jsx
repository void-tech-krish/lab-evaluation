import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    // Using destructuring from props to present the UI deterministically
    const { id, title, description, price, thumbnail } = product;

    // Optional formatting helper
    const formattedPrice = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(price);

    return (
        <div className="card">
            <div className="card-image-container">
                <img
                    src={thumbnail}
                    alt={title}
                    className="card-image"
                    loading="lazy"
                />
            </div>
            <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <p className="card-description">{description}</p>

                <div className="card-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="card-price">{formattedPrice}</span>
                    <Link to={`/products/${id}`} className="card-button" style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
