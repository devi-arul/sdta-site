import React from 'react';
import { Button } from 'react-bootstrap';

const CTAButtons = () => {
  return (
    <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
      <Button variant="outline-light" size="lg" className="px-4 py-2">
        Explore Courses
      </Button>
      <Button variant="primary" size="lg" className="px-4 py-2">
        Enroll Workshops
      </Button>
    </div>
  );
};

export default CTAButtons;
