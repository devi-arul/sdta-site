import React from 'react';
import { Container } from 'react-bootstrap';
import CoursesHeader from './CoursesHeader';
import CourseGrid from './CourseGrid';
import ViewAllCourses from './ViewAllCourses';

const CoursesSection = () => {
  return (
    <section className="py-5">
      <Container>
        <CoursesHeader />
        <CourseGrid />
        <ViewAllCourses />
      </Container>
    </section>
  );
};

export default CoursesSection;
