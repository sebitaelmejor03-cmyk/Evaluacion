import React, { useState, useEffect } from 'react';
import Header from './componentes/Header';
import Navbar from './componentes/Navbar';
import Banner from './componentes/Banner';
import Sidebar from './componentes/Sidebar';
import ProductList from './componentes/ProductList';
import Footer from './componentes/Footer';

import productosLocal from './data/productos.json';

function App() {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');
  const [toast, setToast] = useState({ visible: false, mensaje: '' });
  const [darkMode, setDarkMode] = useState(false);
  const [ordenPrecio, setOrdenPrecio] = useState('normal');

  useEffect(() => {
    fetch('http://localhost:5000/api/productos')
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch(() => {
        setProductos(productosLocal);
      });
  }, []);

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
    setToast({ visible: true, mensaje: `¡${producto.nombre} agregado al carrito! 🛒` });
    setTimeout(() => setToast({ visible: false, mensaje: '' }), 3000);
  };

  const productosFiltrados = productos.filter((prod) => {
    const cumpleBusqueda = prod.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const cumpleCategoria = categoriaSeleccionada === 'Todos' || prod.categoria === categoriaSeleccionada;
    return cumpleBusqueda && cumpleCategoria;
  });
  const productosOrdenados = [...productosFiltrados].sort((a, b) => {
    if (ordenPrecio === 'asc') {
      return a.precio - b.precio;
    }
    if (ordenPrecio === 'desc') {
      return b.precio - a.precio;
    }
    return 0;
  });
  
  return (
    /* La caja principal 'app-container' envuelve TODO de principio a fin */
    <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
      
      {/* 1. ZONA INICIO: Envuelve desde el botón hasta el Banner */}
      <div id="inicio">
        <button className="btn-dark-mode-toggle" onClick={() => setDarkMode(!darkMode)}
            style={{
            position: 'fixed', bottom: '80px', right: '20px', zIndex: '10000',
            padding: '12px', borderRadius: '50%', border: 'none', cursor: 'pointer',
            fontSize: '1.5rem', boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
            backgroundColor: darkMode ? '#ffb703' : '#1c2541',
            color: darkMode ? '#000000' : '#ffffff', transition: 'all 0.3s ease'
          }}
          title={darkMode ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
        >
          {darkMode ? '🌞' : '🌙'}
        </button>
        <Header carritoCount={carrito.length} busqueda={busqueda} setBusqueda={setBusqueda} />
        <Navbar />
        <Banner />
      </div>
      {/* AQUÍ CIERRA EL INICIO */}
      
      {/* Filtros y Ordenamiento quedan sueltos al medio */}
      <div className="categories-filter-bar" style={{ padding: '20px 5% 0 5%', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {['Todos', 'Notebook', 'Smartphone', 'Monitor', 'Accesorios'].map((cat) => (
          <button 
            key={cat}
            onClick={() => setCategoriaSeleccionada(cat)}
            style={{
              padding: '8px 16px', border: 'none', borderRadius: '20px', cursor: 'pointer', fontWeight: '600',
              backgroundColor: categoriaSeleccionada === cat ? '#0077b6' : '#e2eafc',
              color: categoriaSeleccionada === cat ? '#ffffff' : '#0077b6', transition: 'all 0.2s'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ padding: '10px 5%', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
        <label style ={{ fontWeight: '600', marginRight: '10px' }}>Ordenar por precio:</label>
        <select 
          value={ordenPrecio}
          onChange={(e) => setOrdenPrecio(e.target.value)}
          style={{
            padding: '8px 16px', border: 'none', borderRadius: '20px', cursor: 'pointer', fontWeight: '600',
            backgroundColor: '#e2eafc',
            color: '#0077b6', transition: 'all 0.2s'
          }}
        >
          <option value="normal">Normal</option>
          <option value="asc">Menor a Mayor</option>
          <option value="desc">Mayor a Menor</option>
        </select>
      </div>
      
      {/* 2. ZONA CONTENIDO PRINCIPAL: Inyectamos los id="nosotros" e id="productos" en sus etiquetas correspondientes */}
      <div className="main-content">
        <aside className="sidebar-layout" id="nosotros">
          <Sidebar />
        </aside>
        <main className="products-layout" id="productos">
          <ProductList productos={productosOrdenados} onAgregar={agregarAlCarrito} />
        </main>
      </div>

      {/* 3. ZONA CONTACTO: Envolvemos el footer con su id */}
      <div id="contacto">
        <Footer />
      </div>

      {toast.visible && <div className="toast-notification">{toast.mensaje}</div>}
    </div>
  );
}

export default App;