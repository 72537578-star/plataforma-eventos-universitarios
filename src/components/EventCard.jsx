import React from 'react';
import { Card, Badge, Button, ProgressBar } from 'react-bootstrap';

const EventCard = ({
  event,
  enrolledCount = 0,
  onEdit,
  onDelete,
  onViewEnrolled,
  onQuickEnroll
}) => {
  const occupancyPct = Math.min(100, Math.round((enrolledCount / (event.capacidad || 1)) * 100));
  const isFull = enrolledCount >= event.capacidad;

  const badgeClass = event.tipo.startsWith('Evento')
    ? 'badge-tipo-Evento'
    : `badge-tipo-${event.tipo}`;

  return (
    <Card className="card-uni h-100">
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Badge className={`${badgeClass} px-2 py-1`}>{event.tipo}</Badge>
          <Badge bg={isFull ? 'danger' : 'success'}>
            {isFull ? 'Cupos Agotados' : `${event.capacidad - enrolledCount} cupos libres`}
          </Badge>
        </div>

        <Card.Title className="fs-5 fw-bold text-dark mb-2">{event.titulo}</Card.Title>
        <Card.Text className="text-muted small flex-grow-1">{event.descripcion}</Card.Text>

        <div className="small text-secondary mb-3">
          <div className="mb-1">
            <i className="bi bi-person-badge me-2 text-primary"></i>
            <strong>Ponente:</strong> {event.ponente}
          </div>
          <div className="mb-1">
            <i className="bi bi-calendar3 me-2 text-primary"></i>
            <strong>Fecha y Hora:</strong> {event.fecha} | {event.hora} hrs
          </div>
          <div>
            <i className="bi bi-geo-alt me-2 text-primary"></i>
            <strong>Lugar:</strong> {event.lugar}
          </div>
        </div>

        <div className="mb-3">
          <div className="d-flex justify-content-between small mb-1">
            <span>Inscritos: {enrolledCount} / {event.capacidad}</span>
            <span>{occupancyPct}%</span>
          </div>
          <ProgressBar
            now={occupancyPct}
            variant={occupancyPct >= 90 ? 'danger' : occupancyPct >= 65 ? 'warning' : 'info'}
            style={{ height: '7px' }}
          />
        </div>

        <div className="d-flex flex-wrap gap-2 pt-2 border-top">
          <Button
            variant="primary"
            size="sm"
            onClick={() => onQuickEnroll(event)}
            disabled={isFull}
          >
            <i className="bi bi-person-plus me-1"></i> Inscribir
          </Button>
          <Button
            variant="outline-info"
            size="sm"
            onClick={() => onViewEnrolled(event)}
          >
            <i className="bi bi-list-check me-1"></i> Inscritos ({enrolledCount})
          </Button>
          <Button
            variant="outline-warning"
            size="sm"
            onClick={() => onEdit(event)}
            aria-label={`Editar ${event.titulo}`}
          >
            <i className="bi bi-pencil-square"></i>
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => onDelete(event)}
            aria-label={`Eliminar ${event.titulo}`}
          >
            <i className="bi bi-trash"></i>
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default EventCard;
