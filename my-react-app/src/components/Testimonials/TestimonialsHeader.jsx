import React from 'react';
import { Row, Col } from 'react-bootstrap';

const TestimonialsHeader = () => {
  return (
    <Row className="mb-5">
      <Col lg={8} className="mx-auto text-center">
        <h2 className="display-5 fw-bold mb-3">What Our Students Say</h2>
        <p className="lead text-muted">
          Hear from our successful graduates who have built thriving careers in tailoring and fashion design.
        </p>
      </Col>
    </Row>
  );
};

export default TestimonialsHeader;
