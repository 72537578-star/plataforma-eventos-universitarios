import React, { useState, useMemo } from 'react';
import { Container, Row, Col, Button, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import SearchFilterBar from '../components/SearchFilterBar';
import EventCard from '../components/EventCard';
import EventFormModal from '../components/EventFormModal';
import EnrolledListModal from '../components/EnrolledListModal';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';

const EventsPage = () => {
  const {
    events,
    loading,
    error,
    addEvent,
    updateEvent,
    deleteEvent,
    getEnrolledByEvent,
    cancelEnrollment
  } = useAppContext();

  const navigate = useNavigate();

  // Estados de búsqueda y filtrado
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('Todos');

  // Estados de modales y feedback
  const [showFormModal, setShowFormModal] = useState(false);
  const [eventToEdit, setEventToEdit] = useState(null);
  const [eventForEnrolled, setEventForEnrolled] = useState(null);
  const [eventToDelete, setEventToDelete] = useState(null);
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      const matchesType = selectedType === 'Todos' || ev.tipo === selectedType;
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !term ||
        ev.titulo.toLowerCase().includes(term) ||
        ev.ponente.toLowerCase().includes(term) ||
        ev.lugar.toLowerCase().includes(term) ||
        (ev.descripcion && ev.descripcion.toLowerCase().includes(term));
      return matchesType && matchesSearch;
    });
  }, [events, searchTerm, selectedType]);

  const handleOpenCreate = () => {
    setEventToEdit(null);
    setShowFormModal(true);
  };

  const handleOpenEdit = (event) => {
    setEventToEdit(event);
    setShowFormModal(true);
  };

  const handleSaveEvent = async (formData, id) => {
    if (id) {
      await updateEvent(id, formData);
      setFeedbackMsg({ type: 'success', text: 'Evento actualizado correctamente.' });
    } else {
      await addEvent(formData);
      setFeedbackMsg({ type: 'success', text: 'Nuevo evento académico registrado con éxito.' });
    }
  };

  const handleConfirmDelete = async () => {
    if (!eventToDelete) return;
    await deleteEvent(eventToDelete.id);
    setFeedbackMsg({
      type: 'warning',
      text: `El evento "${eventToDelete.titulo}" fue eliminado del sistema.`
    });
    setEventToDelete(null);
  };

  const handleQuickEnroll = (event) => {
    navigate(`/inscripciones?eventId=${event.id}`);
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2 text-muted">Cargando eventos académicos...</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h1 className="h3 fw-bold text-dark mb-1">Gestión de Eventos Académicos</h1>
          <p className="text-muted mb-0">
            Administra conferencias, talleres y seminarios dirigidos a estudiantes y docentes.
          </p>
        </div>
        <Button variant="primary" onClick={handleOpenCreate}>
          <i className="bi bi-plus-circle me-2"></i> Registrar Evento
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
      {feedbackMsg && (
        <Alert
          variant={feedbackMsg.type}
          dismissible
          onClose={() => setFeedbackMsg(null)}
        >
          {feedbackMsg.text}
        </Alert>
      )}

      <SearchFilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        onClearFilters={() => {
          setSearchTerm('');
          setSelectedType('Todos');
        }}
      />

      {filteredEvents.length === 0 ? (
        <Alert variant="info" className="text-center py-4">
          No se encontraron eventos académicos que coincidan con los criterios de búsqueda.
        </Alert>
      ) : (
        <Row className="g-4">
          {filteredEvents.map((ev) => (
            <Col key={ev.id} md={6} lg={4}>
              <EventCard
                event={ev}
                enrolledCount={getEnrolledByEvent(ev.id).length}
                onEdit={handleOpenEdit}
                onDelete={(item) => setEventToDelete(item)}
                onViewEnrolled={(item) => setEventForEnrolled(item)}
                onQuickEnroll={handleQuickEnroll}
              />
            </Col>
          ))}
        </Row>
      )}

      <EventFormModal
        show={showFormModal}
        onHide={() => setShowFormModal(false)}
        onSave={handleSaveEvent}
        eventToEdit={eventToEdit}
      />

      <EnrolledListModal
        show={Boolean(eventForEnrolled)}
        onHide={() => setEventForEnrolled(null)}
        event={eventForEnrolled}
        enrolledList={eventForEnrolled ? getEnrolledByEvent(eventForEnrolled.id) : []}
        onCancelEnrollment={cancelEnrollment}
      />

      <ConfirmDeleteModal
        show={Boolean(eventToDelete)}
        onHide={() => setEventToDelete(null)}
        onConfirm={handleConfirmDelete}
        itemName={eventToDelete?.titulo}
      />
    </Container>
  );
};

export default EventsPage;
