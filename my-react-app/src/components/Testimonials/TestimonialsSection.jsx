import React from 'react';
import { Container } from 'react-bootstrap';
import TestimonialsHeader from './TestimonialsHeader';
import TestimonialGrid from './TestimonialGrid';

const TestimonialsSection = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <TestimonialsHeader />
        <TestimonialGrid />
      </Container>
    </section>
  );
};

export default TestimonialsSection;
