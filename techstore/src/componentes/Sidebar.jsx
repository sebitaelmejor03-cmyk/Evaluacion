import React from 'react';
export default function Sidebar() {
  return (
    <div className="info-sidebar">
      <h4>Beneficios de la Empresa</h4>
      <div className="benefit-item"><strong>Envíos rápidos:</strong> Despacho gratis sobre $50.000.</div>
      <div className="benefit-item"><strong>Pago seguro:</strong> Transacciones cifradas vía Webpay.</div>
      <div className="benefit-item"><strong>Garantía extendida:</strong> 1 año de cobertura técnica.</div>
      <div className="benefit-item"><strong>Soporte 24/7:</strong> Atención vía WhatsApp.</div>
    </div>
  );
}