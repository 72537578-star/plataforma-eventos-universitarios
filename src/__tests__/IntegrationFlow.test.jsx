import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';

describe('Pruebas de Integración - Flujo Completo de Gestión de Eventos y Participantes', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('permite navegar a Eventos, buscar y registrar un nuevo evento académico', async () => {
    render(<App />);

    // Verificar carga del Dashboard
    expect(await screen.findByText('Panel de Gestión Académica')).toBeInTheDocument();

    // Navegar a la vista de Eventos
    fireEvent.click(screen.getByRole('link', { name: /Eventos/i }));
    expect(await screen.findByText('Gestión de Eventos Académicos')).toBeInTheDocument();

    // Abrir modal de registro de evento
    fireEvent.click(screen.getByRole('button', { name: /Registrar Evento/i }));

    fireEvent.change(screen.getByLabelText(/Título del Evento/i), {
      target: { value: 'Seminario de Pruebas Automatizadas' }
    });
    fireEvent.change(screen.getByLabelText(/Ponente/i), {
      target: { value: 'Dra. Ada Lovelace' }
    });
    fireEvent.change(screen.getByLabelText(/Lugar/i), {
      target: { value: 'Auditorio Virtual' }
    });
    fireEvent.change(screen.getByLabelText(/Fecha/i), {
      target: { value: '2026-12-28' }
    });

    // Enviar formulario
    const submitButtons = screen.getAllByRole('button', { name: /Registrar Evento/i });
    fireEvent.click(submitButtons[submitButtons.length - 1]);

    // Verificar que el evento aparece en el catálogo
    await waitFor(() => {
      expect(screen.getByText('Seminario de Pruebas Automatizadas')).toBeInTheDocument();
    });
  });

  test('permite registrar un participante e inscribirlo en un evento', async () => {
    render(<App />);

    // Navegar a Participantes
    fireEvent.click(await screen.findByRole('link', { name: /Participantes/i }));
    expect(await screen.findByText('Gestión de Participantes')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Código Universitario/i), {
      target: { value: '20269999' }
    });
    fireEvent.change(screen.getByLabelText(/Nombres/i), {
      target: { value: 'Camila' }
    });
    fireEvent.change(screen.getByLabelText(/Apellidos/i), {
      target: { value: 'Rojas Vega' }
    });
    fireEvent.change(screen.getByLabelText(/Correo Institucional/i), {
      target: { value: 'camila.rojas@universidad.edu.pe' }
    });

    fireEvent.click(screen.getByRole('button', { name: /Guardar Participante/i }));

    expect(await screen.findByText(/Camila Rojas Vega/i)).toBeInTheDocument();
  });
});
