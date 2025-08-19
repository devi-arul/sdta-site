import React from 'react';
import { Nav } from 'react-bootstrap';

const NavigationMenu = () => {
  const menuItems = [
    { href: '#home', label: 'Home' },
    { href: '#courses', label: 'Courses' },
    { href: '#workshops', label: 'Workshops' },
    { href: '#about', label: 'About Us' },
    { href: '#contact', label: 'Contact' }
  ];

  return (
    <Nav className="ms-auto">
      {menuItems.map((item, index) => (
        <Nav.Link key={index} href={item.href} className="px-3">
          {item.label}
        </Nav.Link>
      ))}
    </Nav>
  );
};

export default NavigationMenu;
