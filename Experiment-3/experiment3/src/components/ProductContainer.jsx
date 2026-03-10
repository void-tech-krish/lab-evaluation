import React, { useState, useEffect, useCallback } from 'react';
import ProductList from './ProductList';

/**
 * Closure to track API fetch attempts and the last fetch timestamp.
 * This encapsulates state outside the React render cycle, fulfilling the requirement.
 */
const createFetchTracker = () => {
    let fetchAttempts = 0;
    let lastFetchTimestamp = null;

    return {
        recordAttempt: () => {
            fetchAttempts += 1;
            lastFetchTimestamp = new Date().toISOString();
            console.log(`[FetchTracker] Attempt #${fetchAttempts} at ${lastFetchTimestamp}`);
        },
        getStats: () => ({ fetchAttempts, lastFetchTimestamp })
    };
};

// Instantiate the closure outside the component so its state persists across re-renders
const apiTracker = createFetchTracker();

const ProductContainer = () => {
    // Container Component (Smart Component) State
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch logic using async/await and promise chaining
    const fetchProducts = useCallback(async () => {
        setLoading(true);
        setError(null);

        // Record attempt using our closure
        apiTracker.recordAttempt();

        try {
            // Simulate network delay to demonstrate the Skeleton UI beautifully
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Demonstrating async/await AND promise chaining together
            await fetch('https://dummyjson.com/products?limit=12')
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    setProducts(data.products);
                });

        } catch (err) {
            console.error('Failed to fetch products:', err);
            setError('Failed to load products. Please check your connection.');
        } finally {
            setLoading(false);
        }
    }, []);

    // React useEffect Hook to trigger fetch on mount
    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Pass necessary props down to the presentational (dumb) components
    return (
        <ProductList
            products={products}
            loading={loading}
            error={error}
            onRetry={fetchProducts}
        />
    );
};

export default ProductContainer;
