import React from 'react';
import { Row, Col, Form, InputGroup, Button } from 'react-bootstrap';

const SearchFilterBar = ({
  searchTerm,
  onSearchChange,
  selectedType,
  onTypeChange,
  onClearFilters,
  placeholder = 'Buscar por título, ponente o lugar...'
}) => {
  return (
    <div className="bg-white p-3 rounded-3 shadow-sm mb-4 border">
      <Row className="g-3 align-items-center">
        <Col md={6}>
          <InputGroup>
            <InputGroup.Text className="bg-light">
              <i className="bi bi-search text-muted"></i>
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder={placeholder}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Buscar eventos"
            />
          </InputGroup>
        </Col>
        <Col md={4}>
          <Form.Select
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
            aria-label="Filtrar por categoría"
          >
            <option value="Todos">Todas las categorías</option>
            <option value="Conferencia">Conferencias</option>
            <option value="Taller">Talleres</option>
            <option value="Seminario">Seminarios</option>
            <option value="Evento Académico">Eventos Académicos</option>
          </Form.Select>
        </Col>
        <Col md={2} className="d-grid">
          <Button
            variant="outline-secondary"
            onClick={onClearFilters}
            disabled={!searchTerm && selectedType === 'Todos'}
          >
            <i className="bi bi-x-circle me-1"></i> Limpiar
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default SearchFilterBar;
