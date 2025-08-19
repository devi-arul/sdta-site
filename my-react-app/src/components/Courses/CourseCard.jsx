import React from 'react';
import { Col, Card, Button, Badge } from 'react-bootstrap';

const CourseCard = ({ image, title, description, price, duration }) => {
  return (
    <Col md={6} lg={4}>
      <Card className="h-100 shadow-sm border-0">
        <Card.Img variant="top" src={image} alt={title} className="course-image" />
        <Card.Body className="d-flex flex-column">
          <div className="mb-3">
            <Badge bg="primary" className="mb-2">{duration}</Badge>
          </div>
          <Card.Title className="h5 mb-3">{title}</Card.Title>
          <Card.Text className="text-muted flex-grow-1">{description}</Card.Text>
          <div className="mt-auto">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="h5 text-primary fw-bold mb-0">{price}</span>
            </div>
            <Button variant="outline-primary" className="w-100">
              Enroll Now
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default CourseCard;
