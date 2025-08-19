import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import HeroContent from './HeroContent';
import CTAButtons from './CTAButtons';

const HeroBanner = () => {
  return (
    <section className="hero-banner position-relative bg-dark text-white py-5">
      <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100"></div>
      <Container className="position-relative">
        <Row className="min-vh-75 align-items-center">
          <Col lg={8} className="mx-auto text-center">
            <HeroContent />
            <CTAButtons />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroBanner;
