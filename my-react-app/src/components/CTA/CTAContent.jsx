import React from 'react';
import { Button } from 'react-bootstrap';

const CTAContent = () => {
  return (
    <>
      <h2 className="display-5 fw-bold mb-4">
        Ready to Start Your Tailoring Journey?
      </h2>
      <p className="lead mb-5">
        Join thousands of successful students and transform your passion for tailoring into a rewarding career. 
        Start with our beginner-friendly courses or enhance your skills with our specialized workshops.
      </p>
      <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
        <Button variant="light" size="lg" className="px-5">
          Explore All Courses
        </Button>
        <Button variant="outline-light" size="lg" className="px-5">
          Contact Us Today
        </Button>
      </div>
    </>
  );
};

export default CTAContent;
