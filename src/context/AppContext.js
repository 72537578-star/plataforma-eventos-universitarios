import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { eventService } from '../services/eventService';
import { participantService } from '../services/participantService';
import { registrationService } from '../services/registrationService';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext debe utilizarse dentro de un AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [dataSource, setDataSource] = useState('loading');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAllData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [eventsRes, participantsData, registrationsData] = await Promise.all([
        eventService.getAll(),
        participantService.getAll(),
        registrationService.getAll()
      ]);
      setEvents(eventsRes.data);
      setDataSource(eventsRes.source);
      setParticipants(participantsData);
      setRegistrations(registrationsData);
    } catch (err) {
      setError(err.message || 'Error al cargar los datos de la plataforma');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Operaciones de Eventos
  const addEvent = async (eventData) => {
    const created = await eventService.create(eventData);
    setEvents((prev) => [created, ...prev]);
    return created;
  };

  const updateEvent = async (id, eventData) => {
    const updated = await eventService.update(id, eventData);
    setEvents((prev) => prev.map((ev) => (ev.id === id ? updated : ev)));
    return updated;
  };

  const deleteEvent = async (id) => {
    await eventService.remove(id);
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    setRegistrations((prev) => prev.filter((reg) => reg.eventId !== id));
  };

  // Operaciones de Participantes
  const addParticipant = async (participantData) => {
    const created = await participantService.create(participantData);
    setParticipants((prev) => [created, ...prev]);
    return created;
  };

  // Operaciones de Inscripción
  const enrollParticipant = async (eventId, participantId) => {
    const targetEvent = events.find((e) => e.id === eventId);
    const createdReg = await registrationService.enroll({
      eventId,
      participantId,
      maxCapacity: targetEvent ? targetEvent.capacidad : undefined
    });
    setRegistrations((prev) => [createdReg, ...prev]);
    return createdReg;
  };

  const cancelEnrollment = async (registrationId) => {
    await registrationService.cancel(registrationId);
    setRegistrations((prev) => prev.filter((r) => r.id !== registrationId));
  };

  // Helper para consultar inscritos por evento con datos completos
  const getEnrolledByEvent = useCallback(
    (eventId) => {
      return registrations
        .filter((r) => r.eventId === eventId)
        .map((reg) => {
          const participant = participants.find((p) => p.id === reg.participantId);
          return {
            ...reg,
            participant: participant || {
              id: reg.participantId,
              codigo: 'N/A',
              nombres: 'Participante',
              apellidos: 'Desconocido',
              correo: '-',
              rol: 'Estudiante',
              facultad: '-'
            }
          };
        });
    },
    [registrations, participants]
  );

  const value = {
    events,
    participants,
    registrations,
    dataSource,
    loading,
    error,
    reloadData: loadAllData,
    addEvent,
    updateEvent,
    deleteEvent,
    addParticipant,
    enrollParticipant,
    cancelEnrollment,
    getEnrolledByEvent
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
