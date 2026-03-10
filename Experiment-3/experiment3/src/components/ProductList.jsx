import React from 'react';
import ProductCard from './ProductCard';
import SkeletonCard from './SkeletonCard';

const ProductList = ({ products, loading, error, onRetry }) => {
    if (error) {
        return (
            <div className="error-container">
                <h2>Oops! Something went wrong.</h2>
                <p>{error}</p>
                <button onClick={onRetry} className="try-again-button">Try Again</button>
            </div>
        );
    }

    return (
        <div className="product-grid">
            {loading
                ? Array.from({ length: 8 }).map((_, idx) => <SkeletonCard key={idx} />)
                : products.map((product) => <ProductCard key={product.id} product={product} />)
            }
        </div>
    );
};

export default ProductList;
