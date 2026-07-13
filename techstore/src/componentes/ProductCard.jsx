import React from 'react';
export default function ProductCard({ producto, onAgregar }) {
  return (
    <div className="product-card">
      <img className="product-img" src={producto.imagen} alt={producto.nombre} />
      <h4 className="product-name">{producto.nombre}</h4>
      <div className="product-rating">{'★'.repeat(producto.valoracion)}{'☆'.repeat(5 - producto.valoracion)}</div>
      <p className="product-price">${producto.precio.toLocaleString('es-CL')}</p>
      <button className="btn-add-cart" onClick={() => onAgregar(producto)}>🛒 Agregar al carrito</button>
    </div>
  );
}