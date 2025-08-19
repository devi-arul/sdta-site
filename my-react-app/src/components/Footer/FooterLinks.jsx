import React from 'react';
import { Col, Row } from 'react-bootstrap';

const FooterLinks = () => {
  const quickLinks = [
    'About Us',
    'Our Story',
    'Instructors',
    'Success Stories',
    'Blog'
  ];

  const courses = [
    'Basic Tailoring',
    'Advanced Tailoring',
    'Fashion Design',
    'Weekend Workshops',
    'Online Courses'
  ];

  const contact = [
    '123 Fashion Street',
    'Chennai - 600001',
    '+91 98765 43210',
    'info@sathyanext.com'
  ];

  return (
    <>
      <Col lg={2} md={6}>
        <h6 className="fw-bold mb-3">Quick Links</h6>
        <ul className="list-unstyled">
          {quickLinks.map((link, index) => (
            <li key={index} className="mb-2">
              <a href="#" className="text-muted text-decoration-none hover-link">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </Col>

      <Col lg={3} md={6}>
        <h6 className="fw-bold mb-3">Our Courses</h6>
        <ul className="list-unstyled">
          {courses.map((course, index) => (
            <li key={index} className="mb-2">
              <a href="#" className="text-muted text-decoration-none hover-link">
                {course}
              </a>
            </li>
          ))}
        </ul>
      </Col>

      <Col lg={3} md={6}>
        <h6 className="fw-bold mb-3">Contact Info</h6>
        <ul className="list-unstyled">
          {contact.map((info, index) => (
            <li key={index} className="mb-2 text-muted">
              {info}
            </li>
          ))}
        </ul>
      </Col>
    </>
  );
};

export default FooterLinks;
