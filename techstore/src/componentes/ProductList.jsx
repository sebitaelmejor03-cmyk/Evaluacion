import React from 'react';
import ProductCard from './ProductCard';
export default function ProductList({ productos, onAgregar }) {
  return (
    <section className="products-section">
      <h3>Productos Destacados</h3>
      <div className="products-grid">
        {productos.map(prod => (
          <ProductCard key={prod.id} producto={prod} onAgregar={onAgregar} />
        ))}
      </div>
    </section>
  );
}