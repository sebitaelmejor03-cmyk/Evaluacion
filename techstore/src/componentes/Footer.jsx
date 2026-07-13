import React from 'react';
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-highlights">
        <div className="highlight-item"><strong>Hasta 12 cuotas sin interes</strong></div>
        <div className="highlight-item"><strong>Despachos en 24 a 48 </strong ></div>
        <div className="highlight-item"><strong>Devoluciones faciles</strong></div>
        <div className="highlight-item"><strong>Calidad garantizada</strong></div>
      </div>
      <div className="footer-main-content">
        <div className="footer-contact">
          <h5>TechStore Chile</h5>
          <p>Av. Alemania 333, Los angeles, Chile</p>
          <p>contacto@techstore.cl | +56 9 1234 5678</p>
          </div>
      
      <div className="footer-socials">
        <h5>Síguenos</h5>
        <div className="social-links">
          <a href="https://facebook.com" target="_blank" rel="noreferrer"><img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg" alt="Facebook" style={{ width: '22px', height: '22px' }} /></a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram" style={{ width: '22px', height: '22px' }} /></a>
      </div>
    </div>
        
        <div className="footer-rights">
          <p>2026 TechStore Chile. Todos los derechos reservados. INACAP.</p>
        </div>
      </div>
    </footer>
  );
}