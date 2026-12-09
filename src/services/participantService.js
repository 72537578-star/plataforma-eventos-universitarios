import apiClient from './apiClient';
import { INITIAL_PARTICIPANTS } from '../data/initialMockData';

const STORAGE_KEY = 'unieventos_participants_v1';

const getLocalParticipants = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PARTICIPANTS));
    return [...INITIAL_PARTICIPANTS];
  }
  return JSON.parse(stored);
};

const saveLocalParticipants = (participants) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(participants));
};

export const participantService = {
  // Listar participantes (GET /participants)
  async getAll() {
    try {
      const response = await apiClient.get('/participants');
      saveLocalParticipants(response.data);
      return response.data;
    } catch (error) {
      if (error.isNetworkError) {
        return getLocalParticipants();
      }
      throw error;
    }
  },

  // Registrar participante (POST /participants)
  async create(participantData) {
    const existing = getLocalParticipants();
    const duplicate = existing.some(
      (p) =>
        p.codigo.toLowerCase() === participantData.codigo.trim().toLowerCase() ||
        p.correo.toLowerCase() === participantData.correo.trim().toLowerCase()
    );

    if (duplicate) {
      throw new Error('Ya existe un participante registrado con ese código universitario o correo institucional.');
    }

    const newParticipant = {
      ...participantData,
      id: `par-${Date.now()}`,
      codigo: participantData.codigo.trim(),
      nombres: participantData.nombres.trim(),
      apellidos: participantData.apellidos.trim(),
      correo: participantData.correo.trim()
    };

    try {
      const response = await apiClient.post('/participants', newParticipant);
      saveLocalParticipants([response.data, ...existing]);
      return response.data;
    } catch (error) {
      if (error.isNetworkError) {
        saveLocalParticipants([newParticipant, ...existing]);
        return newParticipant;
      }
      throw error;
    }
  }
};
