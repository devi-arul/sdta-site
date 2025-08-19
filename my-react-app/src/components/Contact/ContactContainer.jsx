import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';

const ContactContainer = () => {
  return (
    <section className="py-5">
      <Container>
        <Row className="mb-5">
          <Col lg={8} className="mx-auto text-center">
            <h2 className="display-5 fw-bold mb-3">Get In Touch</h2>
            <p className="lead text-muted">
              Have questions about our courses? Ready to enroll? We'd love to hear from you.
            </p>
          </Col>
        </Row>
        <Row className="g-5">
          <Col lg={6}>
            <ContactInfo />
          </Col>
          <Col lg={6}>
            <ContactForm />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactContainer;
