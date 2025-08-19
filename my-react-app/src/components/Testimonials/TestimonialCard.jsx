import React from 'react';
import { Col, Card } from 'react-bootstrap';
import StarRating from '../UI/StarRating';

const TestimonialCard = ({ name, image, rating, text, course }) => {
  return (
    <Col md={6} lg={4}>
      <Card className="h-100 border-0 shadow-sm">
        <Card.Body className="text-center">
          <img 
            src={image} 
            alt={name} 
            className="rounded-circle mb-3"
            width="80"
            height="80"
            style={{ objectFit: 'cover' }}
          />
          <Card.Title className="h6 mb-2">{name}</Card.Title>
          <p className="text-muted small mb-3">{course}</p>
          <StarRating rating={rating} />
          <Card.Text className="mt-3 text-muted font-italic">
            "{text}"
          </Card.Text>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default TestimonialCard;
