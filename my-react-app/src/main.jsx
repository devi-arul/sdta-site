import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import {
  // Layout
  Container,
  Row,
  Col,
  
  // Navigation
  Navbar,
  Nav,
  NavDropdown,
  Breadcrumb,
  
  // Content
  Card,
  ListGroup,
  Table,
  
  // Components
  Accordion,
  Alert,
  Badge,
  Button,
  ButtonGroup,
  ButtonToolbar,
  Dropdown,
  DropdownButton,
  SplitButton,
  
  // Forms
  Form,
  FormControl,
  FormLabel,
  FormText,
  FormCheck,
  FormSelect,
  FormFloating,
  InputGroup,
  
  // Media
  Carousel,
  Figure,
  Image,
  
  // Overlays
  Modal,
  Offcanvas,
  OverlayTrigger,
  Popover,
  Tooltip,
  
  // Navigation
  Pagination,
  Tab,
  Tabs,
  
  // Indicators
  Placeholder,
  ProgressBar,
  Spinner,
  
  // Utilities
  CloseButton,
  Collapse,
  Fade,
  Stack,
  
  // Toast
  Toast,
  ToastContainer
} from 'react-bootstrap'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)