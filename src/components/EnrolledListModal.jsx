import React from 'react';
import { Modal, Table, Badge, Button, Alert } from 'react-bootstrap';

const EnrolledListModal = ({ show, onHide, event, enrolledList = [], onCancelEnrollment }) => {
  if (!event) return null;

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton className="bg-light">
        <Modal.Title className="fs-5 fw-bold text-primary">
          <i className="bi bi-people-fill me-2"></i>
          Participantes Inscritos: {event.titulo}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="text-muted small">
            <strong>Lugar:</strong> {event.lugar} | <strong>Fecha:</strong> {event.fecha}
          </span>
          <Badge bg="primary" className="fs-6">
            Total: {enrolledList.length} / {event.capacidad}
          </Badge>
        </div>

        {enrolledList.length === 0 ? (
          <Alert variant="info" className="mb-0">
            Aún no hay participantes inscritos en este evento académico.
          </Alert>
        ) : (
          <div className="table-responsive">
            <Table hover bordered align="middle" className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>Código</th>
                  <th>Participante</th>
                  <th>Rol</th>
                  <th>Facultad</th>
                  <th>Correo</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {enrolledList.map((item) => (
                  <tr key={item.id}>
                    <td className="fw-semibold">{item.participant.codigo}</td>
                    <td>
                      {item.participant.nombres} {item.participant.apellidos}
                    </td>
                    <td>
                      <Badge bg={item.participant.rol === 'Docente' ? 'dark' : 'info'}>
                        {item.participant.rol}
                      </Badge>
                    </td>
                    <td className="small">{item.participant.facultad}</td>
                    <td className="small">{item.participant.correo}</td>
                    <td>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => onCancelEnrollment(item.id)}
                        title="Retirar inscripción"
                      >
                        <i className="bi bi-person-x"></i>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default EnrolledListModal;
