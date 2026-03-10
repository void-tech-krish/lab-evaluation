import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SkeletonCard from '../components/SkeletonCard';

const ProductDetailsPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignoreFlag = { current: false };

        const fetchProductDetails = async () => {
            setLoading(true);
            setError(null);

            try {
                await new Promise(resolve => setTimeout(resolve, 800)); // Simulate delay
                const response = await fetch(`https://dummyjson.com/products/${id}`);

                if (!response.ok) {
                    throw new Error('Failed to fetch product details.');
                }

                const data = await response.json();

                if (!ignoreFlag.current) {
                    setProduct(data);
                }
            } catch (err) {
                if (!ignoreFlag.current) {
                    setError(err.message);
                }
            } finally {
                if (!ignoreFlag.current) {
                    setLoading(false);
                }
            }
        };

        fetchProductDetails();

        return () => {
            ignoreFlag.current = true;
        };
    }, [id]);

    if (loading) {
        return (
            <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
                <SkeletonCard />
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <h2>Error Loading Product</h2>
                <p>{error}</p>
                <Link to="/products">Back to Products</Link>
            </div>
        );
    }

    if (!product) return null;

    return (
        <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
            <Link to="/products" style={{ display: 'inline-block', marginBottom: '2rem', color: '#666', textDecoration: 'none' }}>
                &larr; Back to Products
            </Link>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 300px' }}>
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        style={{ width: '100%', borderRadius: '8px', background: '#f5f5f5' }}
                    />
                </div>

                <div style={{ flex: '2 1 400px' }}>
                    <h1 style={{ marginTop: 0 }}>{product.title}</h1>
                    <p style={{ fontSize: '1.2rem', color: '#666' }}>{product.brand} - {product.category}</p>

                    <h2 style={{ fontSize: '2rem', marginTop: '1rem', color: '#0a0a0a' }}>
                        ${product.price}
                    </h2>

                    <p style={{ lineHeight: '1.6', marginTop: '1.5rem' }}>{product.description}</p>

                    <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                        <span style={{ padding: '0.4rem 0.8rem', background: '#e0e0e0', borderRadius: '4px', fontSize: '0.9rem' }}>
                            Rating: {product.rating} / 5
                        </span>
                        <span style={{ padding: '0.4rem 0.8rem', background: '#e0e0e0', borderRadius: '4px', fontSize: '0.9rem' }}>
                            Stock: {product.stock}
                        </span>
                    </div>

                    <button style={{
                        marginTop: '2rem',
                        width: '100%',
                        padding: '1rem',
                        background: '#0a0a0a',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '1.1rem',
                        cursor: 'pointer'
                    }}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;
