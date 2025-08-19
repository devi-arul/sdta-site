import React from 'react';
import { Row, Col } from 'react-bootstrap';

const WorkshopHeader = () => {
  return (
    <Row className="mb-5">
      <Col lg={8} className="mx-auto text-center">
        <h2 className="display-5 fw-bold mb-3">Special Summer Workshops 2023</h2>
        <p className="lead">
          Intensive weekend workshops designed for quick skill enhancement. 
          Perfect for beginners and professionals looking to learn specific techniques.
        </p>
      </Col>
    </Row>
  );
};

export default WorkshopHeader;
