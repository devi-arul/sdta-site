import React from 'react';
import { Card } from 'react-bootstrap';

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: '📍',
      title: 'Address',
      info: '123 Fashion Street, Tailoring District, Chennai - 600001'
    },
    {
      icon: '📞',
      title: 'Phone',
      info: '+91 98765 43210'
    },
    {
      icon: '✉️',
      title: 'Email',
      info: 'info@sathyanexttailoring.com'
    },
    {
      icon: '🕒',
      title: 'Working Hours',
      info: 'Monday - Saturday: 9:00 AM - 6:00 PM\nSunday: Closed'
    }
  ];

  return (
    <div>
      <h3 className="mb-4">Contact Information</h3>
      {contactDetails.map((detail, index) => (
        <Card key={index} className="mb-3 border-0 shadow-sm">
          <Card.Body>
            <div className="d-flex align-items-start">
              <span className="fs-4 me-3">{detail.icon}</span>
              <div>
                <h6 className="fw-bold mb-1">{detail.title}</h6>
                <p className="text-muted mb-0" style={{ whiteSpace: 'pre-line' }}>
                  {detail.info}
                </p>
              </div>
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default ContactInfo;
