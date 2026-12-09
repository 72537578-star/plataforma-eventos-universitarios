import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="footer-uni py-3 mt-5">
      <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center small">
        <span>
          &copy; {new Date().getFullYear()} Universidad - Plataforma de Gestión de Eventos Académicos
        </span>
        <span className="text-white-50">
          Desarrollado con React, React Router, Axios &amp; Bootstrap 5
        </span>
      </Container>
    </footer>
  );
};

export default Footer;
