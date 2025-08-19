import React from 'react';
import { Row, Col } from 'react-bootstrap';

const CoursesHeader = () => {
  return (
    <Row className="mb-5">
      <Col lg={8} className="mx-auto text-center">
        <h2 className="display-5 fw-bold mb-3">Our Professional Courses</h2>
        <p className="lead text-muted">
          Comprehensive tailoring courses designed to take you from beginner to professional. 
          Learn at your own pace with hands-on training and expert guidance.
        </p>
      </Col>
    </Row>
  );
};

export default CoursesHeader;
