import { useState } from 'react'
import { Container, Row, Col, Button, Card } from 'react-bootstrap'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Container fluid className="min-vh-100 d-flex align-items-center justify-content-center" data-bs-theme="dark">
      <Container style={{ maxWidth: '1280px' }}>
        <Row className="text-center">
          <Col>
            <div className="mb-4">
              <a href="https://vite.dev" target="_blank" rel="noopener noreferrer" className="me-3">
                <img src={viteLogo} className="logo" alt="Vite logo" />
              </a>
              <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
                <img src={reactLogo} className="logo react" alt="React logo" />
              </a>
            </div>
            
            <h1 className="display-large mb-4">Vite + React</h1>
            
            <Card className="mx-auto custom-card" style={{ maxWidth: '600px' }}>
              <Card.Body>
                <Button 
                  variant="outline-primary" 
                  className="btn-custom mb-3"
                  onClick={() => setCount((count) => count + 1)}
                >
                  count is {count}
                </Button>
                <p className="mb-0">
                  Edit <code>src/App.jsx</code> and save to test HMR
                </p>
              </Card.Body>
            </Card>
            
            <p className="text-docs mt-4">
              Click on the Vite and React logos to learn more
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  )
}

export default App
