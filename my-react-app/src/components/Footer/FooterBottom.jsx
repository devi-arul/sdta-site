import React from 'react';
import { Row, Col } from 'react-bootstrap';

const FooterBottom = () => {
  return (
    <Row className="mt-4 pt-4 border-top border-secondary">
      <Col md={6}>
        <p className="text-muted mb-0">
          © 2023 SathyaNext Tailoring. All rights reserved.
        </p>
      </Col>
      <Col md={6} className="text-md-end">
        <a href="#" className="text-muted text-decoration-none me-3">Privacy Policy</a>
        <a href="#" className="text-muted text-decoration-none">Terms of Service</a>
      </Col>
    </Row>
  );
};

export default FooterBottom;
