import React from 'react';
import { Row } from 'react-bootstrap';
import CourseCard from './CourseCard';

const CourseGrid = () => {
  const courses = [
    {
      image: '/images/basic-tailoring.jpg',
      title: 'Basic Tailoring Course',
      description: 'Learn fundamental tailoring skills including measuring, cutting, and basic stitching techniques.',
      price: '₹15,000',
      duration: '3 Months'
    },
    {
      image: '/images/advanced-tailoring.jpg',
      title: 'Advanced Tailoring',
      description: 'Master complex tailoring techniques for formal wear, wedding outfits, and designer clothing.',
      price: '₹25,000',
      duration: '6 Months'
    },
    {
      image: '/images/fashion-design.jpg',
      title: 'Fashion Design Course',
      description: 'Complete fashion design program covering sketching, pattern making, and garment construction.',
      price: '₹35,000',
      duration: '12 Months'
    }
  ];

  return (
    <Row className="g-4 mb-5">
      {courses.map((course, index) => (
        <CourseCard key={index} {...course} />
      ))}
    </Row>
  );
};

export default CourseGrid;
