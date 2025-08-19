import React from 'react';
import { Col, Card, Button } from 'react-bootstrap';

const WorkshopCard = ({ icon, title, date, time, price, description }) => {
  return (
    <Col md={6} lg={4}>
      <Card className="h-100 bg-white text-dark border-0 shadow">
        <Card.Body className="text-center">
          <div className="workshop-icon fs-1 mb-3">{icon}</div>
          <Card.Title className="h5 mb-3">{title}</Card.Title>
          <div className="mb-3">
            <small className="text-muted d-block">{date}</small>
            <small className="text-muted d-block">{time}</small>
          </div>
          <Card.Text className="text-muted mb-4">{description}</Card.Text>
          <div className="mb-3">
            <span className="h5 text-primary fw-bold">{price}</span>
          </div>
          <Button variant="primary" className="w-100">
            Register Now
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default WorkshopCard;
