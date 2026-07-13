import React from 'react';
export default function Header({ carritoCount, busqueda, setBusqueda }) {
  return (
    <header className="site-header">
      <div className="top-info-bar">
        <div><span>Envíos a todo Chile</span> <span style={{marginLeft:'10px'}}>Compra segura</span> <span> Soporte 24/7 </span></div>
        
        <div className="top-right-socials" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
  <a href="https://facebook.com" target="_blank" rel="noreferrer" title="Facebook">
    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg" alt="Facebook" style={{ width: '18px', height: '18px', display: 'block' }} />
  </a>
  <a href="https://instagram.com" target="_blank" rel="noreferrer" title="Instagram">
    <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram" style={{ width: '18px', height: '18px', display: 'block' }} />
  </a>
</div>
      </div>
      
      <div className="main-header">
        <div className="logo">TechStore Chile</div>
        <div className="search-bar">
          <input type="text" placeholder="Buscar productos..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
          <button className="search-button">Q</button>
        </div>
        <div className="user-actions">
          <button className="btn-login">Iniciar Sesión</button>
          <button className="btn-register">Registrarse</button>
          <div className="cart-badge">🛒 Carrito ({carritoCount})</div>
        </div>
      </div>
    </header>
  );
}