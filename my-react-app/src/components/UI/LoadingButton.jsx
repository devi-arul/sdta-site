import React from 'react';
import { Button, Spinner } from 'react-bootstrap';

const LoadingButton = ({ 
  loading = false, 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  ...props 
}) => {
  return (
    <Button 
      variant={variant} 
      size={size} 
      className={className}
      disabled={loading}
      {...props}
    >
      {loading && (
        <Spinner
          animation="border"
          size="sm"
          className="me-2"
        />
      )}
      {children}
    </Button>
  );
};

export default LoadingButton;
