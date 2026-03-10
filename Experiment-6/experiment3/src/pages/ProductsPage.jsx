import React, { useState, useEffect, useCallback } from 'react';
import ProductList from '../components/ProductList';

const createFetchTracker = () => {
    let fetchAttempts = 0;
    let cacheHits = 0;
    let lastFetchTimestamp = null;

    return {
        recordAttempt: (isCacheHit = false) => {
            fetchAttempts += 1;
            lastFetchTimestamp = new Date().toISOString();
            if (isCacheHit) {
                cacheHits += 1;
                console.log(`[FetchTracker] Cache Hit at ${lastFetchTimestamp} (Total Attempts: ${fetchAttempts})`);
            } else {
                console.log(`[FetchTracker] Network Request at ${lastFetchTimestamp} (Total Attempts: ${fetchAttempts})`);
            }
        },
        getStats: () => ({ fetchAttempts, cacheHits, lastFetchTimestamp })
    };
};

const apiTracker = createFetchTracker();
// Simple in-memory cache to minimize repeated API calls
const apiCache = {};

const ProductsPage = () => {
    // Container Component logic handling domain data
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProducts = useCallback(async (ignoreFlag) => {
        const url = 'https://dummyjson.com/products?limit=12';

        // 1. In-Memory Caching check
        if (apiCache[url]) {
            apiTracker.recordAttempt(true); // Log cache hit
            
            // 2. Prevent Stale State updates
            if (!ignoreFlag.current) {
                setProducts(apiCache[url]);
                setLoading(false);
                setError(null);
            }
            return;
        }

        apiTracker.recordAttempt(false); // Log network request
        setLoading(true);
        setError(null);

        try {
            // Simulate network delay to demonstrate the Skeleton UI beautifully
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();

            // 3. Prevent Race Conditions and Stale State
            if (!ignoreFlag.current) {
                apiCache[url] = data.products; // Store response in cache
                setProducts(data.products);
            }
        } catch (err) {
            // Prevent state updates if component unmounted or re-rendered mid-flight
            if (!ignoreFlag.current) {
                console.error('Failed to fetch products:', err);
                setError('Failed to load products. Please check your connection.');
            }
        } finally {
            if (!ignoreFlag.current) {
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        // Closure variable serving as a flag to track component mount/unmount status
        // and dependency changes (prevents race conditions)
        let ignoreFlag = { current: false };
        
        fetchProducts(ignoreFlag);

        // Cleanup function updates the closure flag, letting the delayed async 
        // callback know that it should discard its results.
        return () => {
            ignoreFlag.current = true;
        };
    }, [fetchProducts]);

    return (
        <div className="products-page">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                <button 
                    onClick={() => fetchProducts({ current: false })}
                    className="reload-button"
                    style={{ 
                        padding: '0.4rem 0.8rem', 
                        cursor: 'pointer', 
                        background: '#0a0a0a', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '4px' 
                    }}
                >
                    Refetch Data (Test Cache)
                </button>
            </div>

            {/* Passing domain data to Presentational (dumb) components */}
            <ProductList
                products={products}
                loading={loading}
                error={error}
                onRetry={() => fetchProducts({ current: false })}
            />
        </div>
    );
};

export default ProductsPage;
