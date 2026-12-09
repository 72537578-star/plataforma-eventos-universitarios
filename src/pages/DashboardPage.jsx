import React from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const DashboardPage = () => {
  const { events, participants, registrations, loading, error, getEnrolledByEvent } = useAppContext();

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2 text-muted">Cargando panel académico...</p>
      </Container>
    );
  }

  const totalCapacity = events.reduce((acc, ev) => acc + Number(ev.capacidad || 0), 0);
  const studentsCount = participants.filter((p) => p.rol === 'Estudiante').length;
  const teachersCount = participants.filter((p) => p.rol === 'Docente').length;

  return (
    <Container className="py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h1 className="h3 fw-bold text-dark mb-1">Panel de Gestión Académica</h1>
          <p className="text-muted mb-0">
            Resumen operativo de conferencias, talleres, seminarios e inscripciones universitarias.
          </p>
        </div>
        <div className="d-flex gap-2">
          <Button as={Link} to="/eventos" variant="primary">
            <i className="bi bi-calendar-plus me-1"></i> Gestionar Eventos
          </Button>
          <Button as={Link} to="/inscripciones" variant="outline-primary">
            <i className="bi bi-person-check me-1"></i> Nueva Inscripción
          </Button>
        </div>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="g-3 mb-4">
        <Col sm={6} lg={3}>
          <Card className="card-uni stat-card h-100">
            <Card.Body>
              <div className="text-muted small text-uppercase fw-semibold">Eventos Programados</div>
              <div className="fs-2 fw-bold text-primary my-1">{events.length}</div>
              <div className="small text-secondary">Capacidad total: {totalCapacity} cupos</div>
            </Card.Body>
          </Card>
        </Col>

        <Col sm={6} lg={3}>
          <Card className="card-uni stat-card h-100" style={{ borderLeftColor: '#2a9d8f' }}>
            <Card.Body>
              <div className="text-muted small text-uppercase fw-semibold">Participantes Registrados</div>
              <div className="fs-2 fw-bold text-success my-1">{participants.length}</div>
              <div className="small text-secondary">
                {studentsCount} Estudiantes | {teachersCount} Docentes
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col sm={6} lg={3}>
          <Card className="card-uni stat-card h-100" style={{ borderLeftColor: '#e76f51' }}>
            <Card.Body>
              <div className="text-muted small text-uppercase fw-semibold">Inscripciones Activas</div>
              <div className="fs-2 fw-bold text-danger my-1">{registrations.length}</div>
              <div className="small text-secondary">Registros confirmados en sistema</div>
            </Card.Body>
          </Card>
        </Col>

        <Col sm={6} lg={3}>
          <Card className="card-uni stat-card h-100" style={{ borderLeftColor: '#f4a261' }}>
            <Card.Body>
              <div className="text-muted small text-uppercase fw-semibold">Ocupación Global</div>
              <div className="fs-2 fw-bold text-dark my-1">
                {totalCapacity > 0 ? Math.round((registrations.length / totalCapacity) * 100) : 0}%
              </div>
              <div className="small text-secondary">De aforo académico disponible</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="card-uni">
        <Card.Header className="bg-white py-3 d-flex justify-content-between align-items-center">
          <h2 className="h5 fw-bold mb-0">Próximos Eventos Académicos</h2>
          <Button as={Link} to="/eventos" variant="link" size="sm" className="text-decoration-none">
            Ver catálogo completo &rarr;
          </Button>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>Evento</th>
                  <th>Categoría</th>
                  <th>Fecha</th>
                  <th>Ponente</th>
                  <th>Inscritos</th>
                </tr>
              </thead>
              <tbody>
                {events.slice(0, 5).map((ev) => {
                  const count = getEnrolledByEvent(ev.id).length;
                  return (
                    <tr key={ev.id}>
                      <td className="fw-semibold">{ev.titulo}</td>
                      <td>
                        <Badge bg="secondary">{ev.tipo}</Badge>
                      </td>
                      <td>{ev.fecha}</td>
                      <td>{ev.ponente}</td>
                      <td>
                        <Badge bg={count >= ev.capacidad ? 'danger' : 'primary'}>
                          {count} / {ev.capacidad}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default DashboardPage;
