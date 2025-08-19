import React from 'react';
import { Container, Row } from 'react-bootstrap';
import StatCard from './StatCard';

const StatsContainer = () => {
  const stats = [
    { number: '15+', label: 'Years of Experience' },
    { number: '2,500+', label: 'Happy Students' },
    { number: '50+', label: 'Professional Courses' },
    { number: '98%', label: 'Success Rate' }
  ];

  return (
    <section className="py-5 bg-light">
      <Container>
        <Row className="g-4">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default StatsContainer;
