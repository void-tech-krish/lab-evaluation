import React from 'react';
import ProductContainer from './components/ProductContainer';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">Premium Discoveries</h1>
        <p className="subtitle">Curated collection of the finest products</p>
      </header>
      
      <main>
        <ProductContainer />
      </main>
    </div>
  );
}

export default App;
