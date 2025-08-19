import React from 'react';
import { Container } from 'react-bootstrap';
import WorkshopHeader from './WorkshopHeader';
import WorkshopGrid from './WorkshopGrid';

const WorkshopBanner = () => {
  return (
    <section className="py-5 bg-gradient-purple text-white">
      <Container>
        <WorkshopHeader />
        <WorkshopGrid />
      </Container>
    </section>
  );
};

export default WorkshopBanner;
