import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Alert } from 'react-bootstrap';

const INITIAL_STATE = {
  titulo: '',
  tipo: 'Conferencia',
  descripcion: '',
  fecha: '',
  hora: '09:00',
  lugar: '',
  ponente: '',
  capacidad: 50,
  estado: 'Activo'
};

const EventFormModal = ({ show, onHide, onSave, eventToEdit = null }) => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (eventToEdit) {
      setFormData({
        titulo: eventToEdit.titulo || '',
        tipo: eventToEdit.tipo || 'Conferencia',
        descripcion: eventToEdit.descripcion || '',
        fecha: eventToEdit.fecha || '',
        hora: eventToEdit.hora || '09:00',
        lugar: eventToEdit.lugar || '',
        ponente: eventToEdit.ponente || '',
        capacidad: eventToEdit.capacidad || 50,
        estado: eventToEdit.estado || 'Activo'
      });
    } else {
      setFormData(INITIAL_STATE);
    }
    setValidationError('');
  }, [eventToEdit, show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!formData.titulo.trim() || !formData.fecha || !formData.lugar.trim() || !formData.ponente.trim()) {
      setValidationError('Todos los campos obligatorios deben ser completados.');
      return;
    }

    if (Number(formData.capacidad) <= 0) {
      setValidationError('La capacidad debe ser mayor a 0.');
      return;
    }

    setSubmitting(true);
    try {
      await onSave(formData, eventToEdit ? eventToEdit.id : null);
      onHide();
    } catch (err) {
      setValidationError(err.message || 'Ocurrió un error al guardar el evento.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton className="bg-light">
          <Modal.Title className="fw-bold text-primary">
            <i className={`bi ${eventToEdit ? 'bi-pencil-square' : 'bi-calendar-plus'} me-2`}></i>
            {eventToEdit ? 'Actualizar Evento Académico' : 'Registrar Nuevo Evento Académico'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {validationError && <Alert variant="danger">{validationError}</Alert>}

          <Row className="g-3">
            <Col md={8}>
              <Form.Group controlId="eventTitulo">
                <Form.Label>Título del Evento *</Form.Label>
                <Form.Control
                  type="text"
                  name="titulo"
                  placeholder="Ej. Congreso de Ingeniería de Software"
                  value={formData.titulo}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="eventTipo">
                <Form.Label>Categoría *</Form.Label>
                <Form.Select name="tipo" value={formData.tipo} onChange={handleChange}>
                  <option value="Conferencia">Conferencia</option>
                  <option value="Taller">Taller</option>
                  <option value="Seminario">Seminario</option>
                  <option value="Evento Académico">Evento Académico</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group controlId="eventDescripcion">
                <Form.Label>Descripción y Temática</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="descripcion"
                  placeholder="Detalle los objetivos y público dirigido..."
                  value={formData.descripcion}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="eventPonente">
                <Form.Label>Ponente / Expositor *</Form.Label>
                <Form.Control
                  type="text"
                  name="ponente"
                  placeholder="Ej. Dr. Juan Pérez"
                  value={formData.ponente}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="eventLugar">
                <Form.Label>Lugar / Auditorio *</Form.Label>
                <Form.Control
                  type="text"
                  name="lugar"
                  placeholder="Ej. Auditorio Central"
                  value={formData.lugar}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="eventFecha">
                <Form.Label>Fecha *</Form.Label>
                <Form.Control
                  type="date"
                  name="fecha"
                  value={formData.fecha}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="eventHora">
                <Form.Label>Hora de Inicio *</Form.Label>
                <Form.Control
                  type="time"
                  name="hora"
                  value={formData.hora}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="eventCapacidad">
                <Form.Label>Capacidad (Cupos) *</Form.Label>
                <Form.Control
                  type="number"
                  min="1"
                  max="2000"
                  name="capacidad"
                  value={formData.capacidad}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={submitting}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit" disabled={submitting}>
            {submitting ? 'Guardando...' : eventToEdit ? 'Guardar Cambios' : 'Registrar Evento'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default EventFormModal;
