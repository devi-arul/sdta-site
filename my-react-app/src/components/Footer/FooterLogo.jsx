import React from 'react';
import { Col } from 'react-bootstrap';

const FooterLogo = () => {
  return (
    <Col lg={4} md={6}>
      <h5 className="fw-bold mb-3">
        <span className="text-primary">SathyaNext</span> Tailoring
      </h5>
      <p className="text-muted">
        Empowering individuals with professional tailoring skills for over 15 years. 
        Join our community of successful tailors and fashion designers.
      </p>
      <div className="social-links mt-3">
        <a href="#" className="text-white me-3 fs-5">📘</a>
        <a href="#" className="text-white me-3 fs-5">📷</a>
        <a href="#" className="text-white me-3 fs-5">🐦</a>
        <a href="#" className="text-white fs-5">▶️</a>
      </div>
    </Col>
  );
};

export default FooterLogo;
