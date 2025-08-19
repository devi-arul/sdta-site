import React from 'react';
import { Row } from 'react-bootstrap';
import WorkshopCard from './WorkshopCard';

const WorkshopGrid = () => {
  const workshops = [
    {
      icon: '✂️',
      title: 'Button Hole Mastery',
      date: 'July 15-16, 2023',
      time: '10:00 AM - 4:00 PM',
      price: '₹2,500',
      description: 'Master different buttonhole techniques for professional finishing.'
    },
    {
      icon: '👗',
      title: 'Saree Blouse Workshop',
      date: 'July 22-23, 2023',
      time: '9:00 AM - 5:00 PM',
      price: '₹3,000',
      description: 'Learn to create perfect-fitting blouses with various neck designs.'
    },
    {
      icon: '🧵',
      title: 'Embroidery Techniques',
      date: 'July 29-30, 2023',
      time: '10:00 AM - 3:00 PM',
      price: '₹2,000',
      description: 'Explore hand and machine embroidery for garment embellishment.'
    }
  ];

  return (
    <Row className="g-4">
      {workshops.map((workshop, index) => (
        <WorkshopCard key={index} {...workshop} />
      ))}
    </Row>
  );
};

export default WorkshopGrid;
