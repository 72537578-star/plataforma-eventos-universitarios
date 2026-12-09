import apiClient from './apiClient';
import { INITIAL_EVENTS } from '../data/initialMockData';

const STORAGE_KEY = 'unieventos_events_v1';

const getLocalEvents = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_EVENTS));
    return [...INITIAL_EVENTS];
  }
  return JSON.parse(stored);
};

const saveLocalEvents = (events) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
};

export const eventService = {
  // Visualizar todos los eventos (GET /events)
  async getAll() {
    try {
      const response = await apiClient.get('/events');
      saveLocalEvents(response.data);
      return { data: response.data, source: 'api' };
    } catch (error) {
      if (error.isNetworkError) {
        return { data: getLocalEvents(), source: 'local-fallback' };
      }
      throw error;
    }
  },

  // Obtener evento por ID (GET /events/:id)
  async getById(id) {
    try {
      const response = await apiClient.get(`/events/${id}`);
      return response.data;
    } catch (error) {
      if (error.isNetworkError) {
        const found = getLocalEvents().find((e) => e.id === id);
        if (!found) throw new Error('Evento no encontrado');
        return found;
      }
      throw error;
    }
  },

  // Registrar nuevo evento (POST /events)
  async create(eventData) {
    const newEvent = {
      ...eventData,
      id: `evt-${Date.now()}`,
      capacidad: Number(eventData.capacidad),
      estado: eventData.estado || 'Activo'
    };

    try {
      const response = await apiClient.post('/events', newEvent);
      const current = getLocalEvents();
      saveLocalEvents([response.data, ...current]);
      return response.data;
    } catch (error) {
      if (error.isNetworkError) {
        const current = getLocalEvents();
        saveLocalEvents([newEvent, ...current]);
        return newEvent;
      }
      throw error;
    }
  },

  // Actualizar evento existente (PUT /events/:id)
  async update(id, eventData) {
    const updatedPayload = {
      ...eventData,
      id,
      capacidad: Number(eventData.capacidad)
    };

    try {
      const response = await apiClient.put(`/events/${id}`, updatedPayload);
      const current = getLocalEvents().map((e) => (e.id === id ? response.data : e));
      saveLocalEvents(current);
      return response.data;
    } catch (error) {
      if (error.isNetworkError) {
        const current = getLocalEvents().map((e) => (e.id === id ? updatedPayload : e));
        saveLocalEvents(current);
        return updatedPayload;
      }
      throw error;
    }
  },

  // Eliminar evento (DELETE /events/:id)
  async remove(id) {
    try {
      await apiClient.delete(`/events/${id}`);
      const current = getLocalEvents().filter((e) => e.id !== id);
      saveLocalEvents(current);
      return true;
    } catch (error) {
      if (error.isNetworkError) {
        const current = getLocalEvents().filter((e) => e.id !== id);
        saveLocalEvents(current);
        return true;
      }
      throw error;
    }
  }
};
