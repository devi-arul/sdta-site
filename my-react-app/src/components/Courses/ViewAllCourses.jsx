import React from 'react';
import { Row, Col, Button } from 'react-bootstrap';

const ViewAllCourses = () => {
  return (
    <Row>
      <Col className="text-center">
        <Button variant="primary" size="lg" className="px-5">
          View All Courses
        </Button>
      </Col>
    </Row>
  );
};

export default ViewAllCourses;
