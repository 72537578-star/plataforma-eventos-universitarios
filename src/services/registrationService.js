import apiClient from './apiClient';
import { INITIAL_REGISTRATIONS } from '../data/initialMockData';

const STORAGE_KEY = 'unieventos_registrations_v1';

const getLocalRegistrations = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_REGISTRATIONS));
    return [...INITIAL_REGISTRATIONS];
  }
  return JSON.parse(stored);
};

const saveLocalRegistrations = (registrations) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
};

export const registrationService = {
  // Consultar todas las inscripciones (GET /registrations)
  async getAll() {
    try {
      const response = await apiClient.get('/registrations');
      saveLocalRegistrations(response.data);
      return response.data;
    } catch (error) {
      if (error.isNetworkError) {
        return getLocalRegistrations();
      }
      throw error;
    }
  },

  // Inscribir participante en un evento (POST /registrations)
  async enroll({ eventId, participantId, maxCapacity }) {
    const current = getLocalRegistrations();

    const alreadyEnrolled = current.some(
      (r) => r.eventId === eventId && r.participantId === participantId
    );
    if (alreadyEnrolled) {
      throw new Error('El participante ya se encuentra inscrito en este evento.');
    }

    const eventEnrollments = current.filter((r) => r.eventId === eventId);
    if (typeof maxCapacity === 'number' && eventEnrollments.length >= maxCapacity) {
      throw new Error('El evento ha alcanzado su capacidad máxima de participantes.');
    }

    const newRegistration = {
      id: `reg-${Date.now()}`,
      eventId,
      participantId,
      fechaInscripcion: new Date().toISOString(),
      estadoAsistencia: 'Confirmado'
    };

    try {
      const response = await apiClient.post('/registrations', newRegistration);
      saveLocalRegistrations([response.data, ...current]);
      return response.data;
    } catch (error) {
      if (error.isNetworkError) {
        saveLocalRegistrations([newRegistration, ...current]);
        return newRegistration;
      }
      throw error;
    }
  },

  // Cancelar inscripción (DELETE /registrations/:id)
  async cancel(registrationId) {
    try {
      await apiClient.delete(`/registrations/${registrationId}`);
      const updated = getLocalRegistrations().filter((r) => r.id !== registrationId);
      saveLocalRegistrations(updated);
      return true;
    } catch (error) {
      if (error.isNetworkError) {
        const updated = getLocalRegistrations().filter((r) => r.id !== registrationId);
        saveLocalRegistrations(updated);
        return true;
      }
      throw error;
    }
  }
};
