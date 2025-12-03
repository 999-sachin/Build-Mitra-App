// src/pages/MaterialsPage.jsx
import { useState, useMemo } from 'react';
import { VendorCard } from '../components/VendorCard';
import { vendors } from '../data/dataset';
import { Search, Sliders, XCircle } from 'lucide-react';
import {
  Container,
  Row,
  Col,
  Form,
  InputGroup,
  Button,
  Offcanvas,
  Accordion,
} from 'react-bootstrap';

const MaterialsPage = () => {
  // --- STATE MANAGEMENT (No changes here) ---
  const materialVendors = vendors.filter(v => v.category === 'material');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubcategories, setSelectedSubcategories] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // --- FILTERING LOGIC (No changes here) ---
  const filteredVendors = useMemo(() => {
    let result = materialVendors;
    if (searchQuery) {
      result = result.filter(v =>
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.subcategory.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedSubcategories.length > 0) {
      result = result.filter(v => selectedSubcategories.includes(v.subcategory));
    }
    if (selectedLocations.length > 0) {
      result = result.filter(v => selectedLocations.includes(v.location));
    }
    // Sorting by rating is removed as it's not in the new design, but can be added back if needed.
    result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [searchQuery, selectedSubcategories, selectedLocations]);

  // --- EVENT HANDLERS (No changes here) ---
  const handleSubcategoryChange = (sub) => {
    setSelectedSubcategories(prev => prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]);
  };
  const handleLocationChange = (loc) => {
    setSelectedLocations(prev => prev.includes(loc) ? prev.filter(l => l !== loc) : [...prev, loc]);
  };
  const handleClearFilters = () => {
    setSelectedSubcategories([]);
    setSelectedLocations([]);
    setSearchQuery('');
  };

  // --- UNIQUE FILTER OPTIONS (No changes here) ---
  const subcategories = [...new Set(materialVendors.map(v => v.subcategory))];
  const locations = [...new Set(materialVendors.map(v => v.location))];

  return (
    <Container className="py-5" data-bs-theme="dark">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-white">Material Vendors</h1>
        <p className="text-white-50">Find the best suppliers for your project needs.</p>
      </div>

      {/* --- New Search and Filter Row --- */}
      <Row className="g-3 mb-5 align-items-center">
        <Col xs>
          <div className="position-relative">
            <Form.Control
              type="text"
              placeholder="Search by name or material..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ps-5" // Add padding to make space for the icon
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
                backgroundColor: '#097469', // Teal color from design
                border: 'none',
                padding: '0.75rem',
                borderRadius: '15px'
              }}
            >
              <Sliders size={20} />
            </Button>
        </Col>
      </Row>
      
      {/* --- Vendor Grid --- */}
      {filteredVendors.length > 0 ? (
        <Row className="g-4">
          {/* Updated columns to better fit the new, wider card layout */}
          {filteredVendors.map(vendor => (
            <Col key={vendor.id} lg={6}>
              <VendorCard item={vendor} />
            </Col>
          ))}
        </Row>
      ) : (
        <div className="text-center p-5 rounded-4 mt-5" style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
          <XCircle size={48} className="text-muted mb-3" />
          <h4 className="fw-bold text-white">No Vendors Found</h4>
          <p className="text-muted">Try adjusting your search or filters.</p>
        </div>
      )}

      {/* --- Dark Themed OFFCANVAS FILTER MENU --- */}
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
              <Accordion.Header>Subcategory</Accordion.Header>
              <Accordion.Body>
                {subcategories.map(sub => (
                  <Form.Check key={sub} type="checkbox" id={`sub-${sub}`} label={sub} checked={selectedSubcategories.includes(sub)} onChange={() => handleSubcategoryChange(sub)} />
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

export default MaterialsPage;