import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import CTAContent from './CTAContent';

const FinalCTABanner = () => {
  return (
    <section className="py-5 bg-gradient-purple text-white">
      <Container>
        <Row>
          <Col lg={8} className="mx-auto text-center">
            <CTAContent />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default FinalCTABanner;
