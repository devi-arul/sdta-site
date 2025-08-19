import React from 'react';
import { Col, Card } from 'react-bootstrap';

const StatCard = ({ number, label }) => {
  return (
    <Col md={6} lg={3}>
      <Card className="text-center border-0 shadow-sm h-100">
        <Card.Body className="py-4">
          <h3 className="display-5 fw-bold text-primary mb-2">{number}</h3>
          <p className="text-muted mb-0">{label}</p>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default StatCard;
