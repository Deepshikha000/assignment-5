import React from 'react';
import { useFetch } from './hooks/useFetch';
import './App.css';

const API_URL = 'https://dummyjson.com/products?limit=12';

function App() {
  const { data: response, loading, error, refetch } = useFetch(API_URL);
  const products = Array.isArray(response) ? response : response?.products;

  return (
    <div className="container">
      <header className="header">
        <h1>Product Catalog</h1>
        <button className="refresh-btn" onClick={refetch} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </header>

      {loading && (
        <div className="status-container">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      )}

      {error && (
        <div className="status-container error-box">
          <p>Failed to load products: {error}</p>
          <button className="retry-btn" onClick={refetch}>Try Again</button>
        </div>
      )}

      {!loading && !error && products && (
        <main className="product-grid">
          {products.map((product) => {
            // Clean up occasional malformed bracketed image URLs from this dummy API
            const rawImg = product.images?.[0]?.replace(/[\[\]"]/g, '');
            const imageUrl = rawImg && rawImg.startsWith('http')
              ? rawImg
              : 'https://placehold.co/300x200?text=No+Image';

            return (
              <article key={product.id} className="product-card">
                <img
                  src={imageUrl}
                  alt={product.title}
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/300x200?text=Image+Unavailable';
                  }}
                />
                <div className="product-info">
                  <span className="category">
                    {typeof product.category === 'string'
                      ? product.category
                      : product.category?.name || 'General'}
                  </span>
                  <h2>{product.title}</h2>
                  <p className="price">${product.price}</p>
                </div>
              </article>
            );
          })}
        </main>
      )}
    </div>
  );
}

export default App;