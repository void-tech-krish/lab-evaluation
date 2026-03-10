import React from 'react';

const HeavyComponent = React.memo(({ title }) => {
    console.log(`[HeavyComponent] Rendered: ${title}`);

    // Simulate heavy processing or simply structural rendering boundary
    const items = Array.from({ length: 100 }, (_, i) => `Item ${i + 1}`);

    return (
        <div className="heavy-component" style={{ marginTop: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '4px' }}>
            <h3>{title}</h3>
            <p>This component is wrapped in <code>React.memo</code>. Check the console to see when it re-renders.</p>
            <div style={{ maxHeight: '100px', overflowY: 'auto', background: '#f9f9f9', padding: '10px' }}>
                {items.map(item => <span key={item} style={{ marginRight: '10px' }}>{item}</span>)}
            </div>
        </div>
    );
});

export default HeavyComponent;
