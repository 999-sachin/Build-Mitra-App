// src/pages/ProfessionalsPage.jsx
import { useState, useMemo } from 'react';
import { VendorCard } from '../components/VendorCard';
import { professionals } from '../data/dataset'; // Uses professionals data
import { Search, Sliders, XCircle } from 'lucide-react';
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Offcanvas,
  Accordion,
} from 'react-bootstrap';

const ProfessionalsPage = () => {
  // --- STATE MANAGEMENT ---
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialties, setSelectedSpecialties] = useState([]); // Changed to specialty
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // --- FILTERING LOGIC ---
  const filteredProfessionals = useMemo(() => {
    let result = professionals;
    if (searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.specialty.toLowerCase().includes(searchQuery.toLowerCase()) // Search by specialty
      );
    }
    if (selectedSpecialties.length > 0) {
      result = result.filter(p => selectedSpecialties.includes(p.specialty)); // Filter by specialty
    }
    if (selectedLocations.length > 0) {
      result = result.filter(p => selectedLocations.includes(p.location));
    }
    result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [searchQuery, selectedSpecialties, selectedLocations]);

  // --- EVENT HANDLERS ---
  const handleSpecialtyChange = (spec) => {
    setSelectedSpecialties(prev => prev.includes(spec) ? prev.filter(s => s !== spec) : [...prev, spec]);
  };
  const handleLocationChange = (loc) => {
    setSelectedLocations(prev => prev.includes(loc) ? prev.filter(l => l !== loc) : [...prev, loc]);
  };
  const handleClearFilters = () => {
    setSelectedSpecialties([]);
    setSelectedLocations([]);
    setSearchQuery('');
  };

  // --- UNIQUE FILTER OPTIONS ---
  const specialties = [...new Set(professionals.map(p => p.specialty))]; // Get unique specialties
  const locations = [...new Set(professionals.map(p => p.location))];

  return (
    <Container className="py-5" data-bs-theme="dark">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-white">Find Professionals</h1>
        <p className="text-white-50">Connect with the best experts for your project.</p>
      </div>

      {/* --- Search and Filter Row --- */}
      <Row className="g-3 mb-5 align-items-center">
        <Col xs>
          <div className="position-relative">
            <Form.Control
              type="text"
              placeholder="Search by name or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ps-5"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                paddingTop: '0.75rem',
                paddingBottom: '0.75rem',
                borderRadius: '15px'
              }}
            />
            <Search size={18} className="text-white-50 position-absolute top-50 translate-middle-y" style={{ left: '20px' }} />
          </div>
        </Col>
        <Col xs="auto">
            <Button 
              onClick={() => setShowFilters(true)}
              style={{ 
                backgroundColor: '#097469',
                border: 'none',
                padding: '0.75rem',
                borderRadius: '15px'
              }}
            >
              <Sliders size={20} />
            </Button>
        </Col>
      </Row>
      
      {/* --- Professionals Grid --- */}
      {filteredProfessionals.length > 0 ? (
        <Row className="g-4">
          {filteredProfessionals.map(prof => (
            <Col key={prof.id} lg={6}>
              {/* The same VendorCard is used, but we pass the professional's data */}
              <VendorCard item={{ ...prof, subcategory: prof.specialty }} />
            </Col>
          ))}
        </Row>
      ) : (
        <div className="text-center p-5 rounded-4 mt-5" style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
          <XCircle size={48} className="text-muted mb-3" />
          <h4 className="fw-bold text-white">No Professionals Found</h4>
          <p className="text-muted">Try adjusting your search or filters.</p>
        </div>
      )}

      {/* --- OFFCANVAS FILTER MENU --- */}
      <Offcanvas show={showFilters} onHide={() => setShowFilters(false)} data-bs-theme="dark">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Filters</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0 text-white"><Sliders size={20} className="me-2" /> Filters</h4>
            <Button variant="link" size="sm" onClick={handleClearFilters} className="text-decoration-none">Clear All</Button>
          </div>
          <Accordion defaultActiveKey={['0', '1']} alwaysOpen>
            <Accordion.Item eventKey="0">
              <Accordion.Header>Specialty</Accordion.Header>
              <Accordion.Body>
                {specialties.map(spec => (
                  <Form.Check key={spec} type="checkbox" id={`spec-${spec}`} label={spec} checked={selectedSpecialties.includes(spec)} onChange={() => handleSpecialtyChange(spec)} />
                ))}
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>Location</Accordion.Header>
              <Accordion.Body>
                {locations.map(loc => (
                  <Form.Check key={loc} type="checkbox" id={`loc-${loc}`} label={loc} checked={selectedLocations.includes(loc)} onChange={() => handleLocationChange(loc)} />
                ))}
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Offcanvas.Body>
      </Offcanvas>
    </Container>
  );
};

export default ProfessionalsPage;