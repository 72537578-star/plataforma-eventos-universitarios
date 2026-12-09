import React from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const NavbarMenu = () => {
  const { dataSource } = useAppContext();

  return (
    <Navbar expand="lg" variant="dark" className="navbar-uni sticky-top">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="fw-bold d-flex align-items-center gap-2">
          <i className="bi bi-mortarboard-fill fs-4 text-warning"></i>
          <span>UniEventos Académicos</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar-nav" />
        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>
              <i className="bi bi-speedometer2 me-1"></i> Panel General
            </Nav.Link>
            <Nav.Link as={NavLink} to="/eventos">
              <i className="bi bi-calendar-event me-1"></i> Eventos
            </Nav.Link>
            <Nav.Link as={NavLink} to="/participantes">
              <i className="bi bi-people me-1"></i> Participantes
            </Nav.Link>
            <Nav.Link as={NavLink} to="/inscripciones">
              <i className="bi bi-person-check me-1"></i> Inscripciones
            </Nav.Link>
          </Nav>
          <div className="d-flex align-items-center mt-2 mt-lg-0">
            <Badge
              bg={dataSource === 'api' ? 'success' : 'warning'}
              text={dataSource === 'api' ? 'light' : 'dark'}
              className="px-3 py-2"
              title="Estado de conexión con el servicio REST"
            >
              <i className={`bi ${dataSource === 'api' ? 'bi-cloud-check' : 'bi-hdd-network'} me-1`}></i>
              {dataSource === 'api' ? 'API REST Conectada' : 'Modo Local / Respaldo REST'}
            </Badge>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarMenu;
