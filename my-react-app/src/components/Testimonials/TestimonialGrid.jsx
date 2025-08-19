import React from 'react';
import { Row } from 'react-bootstrap';
import TestimonialCard from './TestimonialCard';

const TestimonialGrid = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      image: '/images/student1.jpg',
      rating: 5,
      text: 'The course completely transformed my skills. Now I run my own successful tailoring business with 50+ regular customers.',
      course: 'Advanced Tailoring Course'
    },
    {
      name: 'Ramesh Kumar',
      image: '/images/student2.jpg',
      rating: 5,
      text: 'Excellent teaching methods and practical training. The instructors are very patient and knowledgeable.',
      course: 'Fashion Design Course'
    },
    {
      name: 'Meera Patel',
      image: '/images/student3.jpg',
      rating: 5,
      text: 'Best investment I ever made! The workshops helped me learn specific techniques that boosted my confidence.',
      course: 'Weekend Workshops'
    }
  ];

  return (
    <Row className="g-4">
      {testimonials.map((testimonial, index) => (
        <TestimonialCard key={index} {...testimonial} />
      ))}
    </Row>
  );
};

export default TestimonialGrid;
