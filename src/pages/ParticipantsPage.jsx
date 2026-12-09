import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Table, Badge, Alert } from 'react-bootstrap';
import { useAppContext } from '../context/AppContext';

const INITIAL_FORM = {
  codigo: '',
  nombres: '',
  apellidos: '',
  correo: '',
  rol: 'Estudiante',
  facultad: 'Ingeniería de Sistemas e Informática',
  telefono: ''
};

const ParticipantsPage = () => {
  const { participants, registrations, addParticipant } = useAppContext();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusAlert, setStatusAlert] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusAlert(null);

    if (!formData.codigo.trim() || !formData.nombres.trim() || !formData.apellidos.trim() || !formData.correo.trim()) {
      setStatusAlert({ type: 'danger', text: 'Complete todos los campos obligatorios.' });
      return;
    }

    setSubmitting(true);
    try {
      await addParticipant(formData);
      setFormData(INITIAL_FORM);
      setStatusAlert({
        type: 'success',
        text: 'Participante registrado correctamente en el padrón universitario.'
      });
    } catch (err) {
      setStatusAlert({ type: 'danger', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const filteredParticipants = participants.filter((p) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      p.codigo.toLowerCase().includes(term) ||
      p.nombres.toLowerCase().includes(term) ||
      p.apellidos.toLowerCase().includes(term) ||
      p.correo.toLowerCase().includes(term) ||
      p.facultad.toLowerCase().includes(term)
    );
  });

  const getEventCountForParticipant = (participantId) => {
    return registrations.filter((r) => r.participantId === participantId).length;
  };

  return (
    <Container className="py-4">
      <div className="mb-4">
        <h1 className="h3 fw-bold text-dark mb-1">Gestión de Participantes</h1>
        <p className="text-muted mb-0">
          Registro y consulta de estudiantes y docentes habilitados para eventos académicos.
        </p>
      </div>

      <Row className="g-4">
        <Col lg={4}>
          <Card className="card-uni">
            <Card.Header className="bg-primary text-white fw-bold py-3">
              <i className="bi bi-person-plus-fill me-2"></i>
              Registrar Participante
            </Card.Header>
            <Card.Body>
              {statusAlert && (
                <Alert
                  variant={statusAlert.type}
                  dismissible
                  onClose={() => setStatusAlert(null)}
                >
                  {statusAlert.text}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="partCodigo">
                  <Form.Label>Código Universitario / Legajo *</Form.Label>
                  <Form.Control
                    type="text"
                    name="codigo"
                    placeholder="Ej. 20241088 o DOC-104"
                    value={formData.codigo}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="partNombres">
                  <Form.Label>Nombres *</Form.Label>
                  <Form.Control
                    type="text"
                    name="nombres"
                    placeholder="Ej. María José"
                    value={formData.nombres}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="partApellidos">
                  <Form.Label>Apellidos *</Form.Label>
                  <Form.Control
                    type="text"
                    name="apellidos"
                    placeholder="Ej. Vargas Salazar"
                    value={formData.apellidos}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="partCorreo">
                  <Form.Label>Correo Institucional *</Form.Label>
                  <Form.Control
                    type="email"
                    name="correo"
                    placeholder="usuario@universidad.edu.pe"
                    value={formData.correo}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Row className="g-2 mb-3">
                  <Col sm={6}>
                    <Form.Group controlId="partRol">
                      <Form.Label>Rol Académico *</Form.Label>
                      <Form.Select name="rol" value={formData.rol} onChange={handleChange}>
                        <option value="Estudiante">Estudiante</option>
                        <option value="Docente">Docente</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col sm={6}>
                    <Form.Group controlId="partTelefono">
                      <Form.Label>Teléfono</Form.Label>
                      <Form.Control
                        type="text"
                        name="telefono"
                        placeholder="999888777"
                        value={formData.telefono}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4" controlId="partFacultad">
                  <Form.Label>Facultad / Escuela *</Form.Label>
                  <Form.Select name="facultad" value={formData.facultad} onChange={handleChange}>
                    <option value="Ingeniería de Sistemas e Informática">
                      Ingeniería de Sistemas e Informática
                    </option>
                    <option value="Ingeniería Industrial">Ingeniería Industrial</option>
                    <option value="Ciencias Empresariales">Ciencias Empresariales</option>
                    <option value="Derecho y Ciencias Políticas">
                      Derecho y Ciencias Políticas
                    </option>
                    <option value="Ciencias de la Salud">Ciencias de la Salud</option>
                  </Form.Select>
                </Form.Group>

                <div className="d-grid">
                  <Button variant="primary" type="submit" disabled={submitting}>
                    {submitting ? 'Registrando...' : 'Guardar Participante'}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={8}>
          <Card className="card-uni">
            <Card.Header className="bg-white py-3 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2">
              <span className="fw-bold">
                Padrón de Participantes ({filteredParticipants.length})
              </span>
              <Form.Control
                type="text"
                size="sm"
                style={{ maxWidth: '280px' }}
                placeholder="Buscar por código, nombre o facultad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Card.Header>
            <Card.Body className="p-0">
              <div className="table-responsive">
                <Table hover className="mb-0 align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Código</th>
                      <th>Nombre Completo</th>
                      <th>Rol</th>
                      <th>Facultad</th>
                      <th>Eventos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredParticipants.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center py-4 text-muted">
                          No se encontraron participantes registrados.
                        </td>
                      </tr>
                    ) : (
                      filteredParticipants.map((p) => (
                        <tr key={p.id}>
                          <td className="fw-semibold">{p.codigo}</td>
                          <td>
                            <div>{p.nombres} {p.apellidos}</div>
                            <div className="small text-muted">{p.correo}</div>
                          </td>
                          <td>
                            <Badge bg={p.rol === 'Docente' ? 'dark' : 'info'}>{p.rol}</Badge>
                          </td>
                          <td className="small">{p.facultad}</td>
                          <td>
                            <Badge bg="secondary" pill>
                              {getEventCountForParticipant(p.id)} inscritos
                            </Badge>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ParticipantsPage;
