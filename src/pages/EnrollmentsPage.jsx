import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Table, Badge, Alert } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const EnrollmentsPage = () => {
  const {
    events,
    participants,
    enrollParticipant,
    cancelEnrollment,
    getEnrolledByEvent
  } = useAppContext();

  const [searchParams] = useSearchParams();
  const initialEventId = searchParams.get('eventId') || '';

  const [selectedEventId, setSelectedEventId] = useState(initialEventId);
  const [selectedParticipantId, setSelectedParticipantId] = useState('');
  const [filterEventId, setFilterEventId] = useState(initialEventId);
  const [alertMsg, setAlertMsg] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (events.length > 0 && !selectedEventId) {
      setSelectedEventId(events[0].id);
    }
    if (events.length > 0 && !filterEventId) {
      setFilterEventId(events[0].id);
    }
  }, [events, selectedEventId, filterEventId]);

  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    setAlertMsg(null);

    if (!selectedEventId || !selectedParticipantId) {
      setAlertMsg({
        type: 'danger',
        text: 'Debe seleccionar tanto un evento académico como un participante.'
      });
      return;
    }

    setSubmitting(true);
    try {
      await enrollParticipant(selectedEventId, selectedParticipantId);
      setFilterEventId(selectedEventId);
      setSelectedParticipantId('');
      setAlertMsg({
        type: 'success',
        text: 'Inscripción registrada exitosamente. El participante ya figura en la lista oficial.'
      });
    } catch (err) {
      setAlertMsg({ type: 'danger', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const activeEvent = events.find((e) => e.id === filterEventId);
  const enrolledList = filterEventId ? getEnrolledByEvent(filterEventId) : [];

  return (
    <Container className="py-4">
      <div className="mb-4">
        <h1 className="h3 fw-bold text-dark mb-1">Inscripción y Consulta de Participantes</h1>
        <p className="text-muted mb-0">
          Asigna estudiantes o docentes a eventos académicos y verifica la nómina de inscritos.
        </p>
      </div>

      <Row className="g-4">
        <Col lg={5}>
          <Card className="card-uni">
            <Card.Header className="bg-primary text-white fw-bold py-3">
              <i className="bi bi-check2-circle me-2"></i>
              Inscribir Participante en Evento
            </Card.Header>
            <Card.Body>
              {alertMsg && (
                <Alert variant={alertMsg.type} dismissible onClose={() => setAlertMsg(null)}>
                  {alertMsg.text}
                </Alert>
              )}

              <Form onSubmit={handleEnrollSubmit}>
                <Form.Group className="mb-3" controlId="selectEvento">
                  <Form.Label>Seleccione Evento Académico *</Form.Label>
                  <Form.Select
                    value={selectedEventId}
                    onChange={(e) => {
                      setSelectedEventId(e.target.value);
                      setFilterEventId(e.target.value);
                    }}
                  >
                    <option value="">-- Elegir evento --</option>
                    {events.map((ev) => {
                      const count = getEnrolledByEvent(ev.id).length;
                      return (
                        <option key={ev.id} value={ev.id}>
                          {ev.titulo} ({count}/{ev.capacidad} cupos)
                        </option>
                      );
                    })}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4" controlId="selectParticipante">
                  <Form.Label>Seleccione Participante Registrado *</Form.Label>
                  <Form.Select
                    value={selectedParticipantId}
                    onChange={(e) => setSelectedParticipantId(e.target.value)}
                  >
                    <option value="">-- Elegir estudiante o docente --</option>
                    {participants.map((p) => (
                      <option key={p.id} value={p.id}>
                        [{p.codigo}] {p.nombres} {p.apellidos} ({p.rol})
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <div className="d-grid">
                  <Button variant="success" type="submit" disabled={submitting}>
                    <i className="bi bi-person-plus-fill me-2"></i>
                    {submitting ? 'Procesando inscripción...' : 'Confirmar Inscripción'}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={7}>
          <Card className="card-uni">
            <Card.Header className="bg-white py-3 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2">
              <span className="fw-bold">Nómina de Inscritos por Evento</span>
              <Form.Select
                size="sm"
                style={{ maxWidth: '320px' }}
                value={filterEventId}
                onChange={(e) => setFilterEventId(e.target.value)}
                aria-label="Filtrar inscritos por evento"
              >
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.titulo}
                  </option>
                ))}
              </Form.Select>
            </Card.Header>
            <Card.Body>
              {activeEvent && (
                <div className="bg-light p-3 rounded mb-3 d-flex justify-content-between align-items-center">
                  <div>
                    <div className="fw-bold text-primary">{activeEvent.titulo}</div>
                    <div className="small text-muted">
                      Fecha: {activeEvent.fecha} | Ponente: {activeEvent.ponente}
                    </div>
                  </div>
                  <Badge bg="primary" className="fs-6">
                    {enrolledList.length} / {activeEvent.capacidad}
                  </Badge>
                </div>
              )}

              {enrolledList.length === 0 ? (
                <Alert variant="info" className="mb-0">
                  No existen participantes inscritos para el evento seleccionado.
                </Alert>
              ) : (
                <div className="table-responsive">
                  <Table hover bordered align="middle" className="mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Código</th>
                        <th>Participante</th>
                        <th>Rol</th>
                        <th>Estado</th>
                        <th>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enrolledList.map((item) => (
                        <tr key={item.id}>
                          <td className="fw-semibold">{item.participant.codigo}</td>
                          <td>
                            <div>
                              {item.participant.nombres} {item.participant.apellidos}
                            </div>
                            <div className="small text-muted">{item.participant.facultad}</div>
                          </td>
                          <td>
                            <Badge bg={item.participant.rol === 'Docente' ? 'dark' : 'info'}>
                              {item.participant.rol}
                            </Badge>
                          </td>
                          <td>
                            <Badge bg="success">{item.estadoAsistencia}</Badge>
                          </td>
                          <td>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => cancelEnrollment(item.id)}
                            >
                              Retirar
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default EnrollmentsPage;
