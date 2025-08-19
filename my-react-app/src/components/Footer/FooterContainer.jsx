import React from 'react';
import { Container, Row } from 'react-bootstrap';
import FooterLogo from './FooterLogo';
import FooterLinks from './FooterLinks';
import FooterBottom from './FooterBottom';

const FooterContainer = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <Container>
        <Row className="g-4">
          <FooterLogo />
          <FooterLinks />
        </Row>
        <FooterBottom />
      </Container>
    </footer>
  );
};

export default FooterContainer;
