import React from 'react';

const SkeletonCard = () => {
    return (
        <div className="skeleton">
            <div className="skeleton-image skeleton-shimmer"></div>
            <div className="skeleton-content">
                <div className="skeleton-title skeleton-shimmer"></div>
                <div className="skeleton-text skeleton-shimmer"></div>
                <div className="skeleton-text short skeleton-shimmer"></div>
                <div className="skeleton-footer">
                    <div className="skeleton-price skeleton-shimmer"></div>
                    <div className="skeleton-button skeleton-shimmer"></div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonCard;
