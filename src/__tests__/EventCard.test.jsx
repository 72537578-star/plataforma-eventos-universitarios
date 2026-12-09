import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import EventCard from '../components/EventCard';

const mockEvent = {
  id: 'evt-1',
  titulo: 'Conferencia de Arquitectura Cloud',
  tipo: 'Conferencia',
  descripcion: 'Sesión técnica sobre microservicios y contenedores.',
  fecha: '2026-12-20',
  hora: '10:00',
  lugar: 'Auditorio Central',
  ponente: 'Dr. Alan Turing',
  capacidad: 100
};

describe('Componente EventCard - Pruebas Unitarias', () => {
  test('renderiza correctamente la información principal del evento', () => {
    render(
      <EventCard
        event={mockEvent}
        enrolledCount={25}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
        onViewEnrolled={jest.fn()}
        onQuickEnroll={jest.fn()}
      />
    );

    expect(screen.getByText('Conferencia de Arquitectura Cloud')).toBeInTheDocument();
    expect(screen.getByText('Conferencia')).toBeInTheDocument();
    expect(screen.getByText(/Dr. Alan Turing/i)).toBeInTheDocument();
    expect(screen.getByText('75 cupos libres')).toBeInTheDocument();
    expect(screen.getByText('Inscritos: 25 / 100')).toBeInTheDocument();
  });

  test('deshabilita el botón de inscripción cuando se alcanza la capacidad máxima', () => {
    render(
      <EventCard
        event={mockEvent}
        enrolledCount={100}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
        onViewEnrolled={jest.fn()}
        onQuickEnroll={jest.fn()}
      />
    );

    expect(screen.getByText('Cupos Agotados')).toBeInTheDocument();
    const enrollBtn = screen.getByRole('button', { name: /Inscribir/i });
    expect(enrollBtn).toBeDisabled();
  });

  test('ejecuta los callbacks al hacer clic en Editar y Eliminar', () => {
    const handleEdit = jest.fn();
    const handleDelete = jest.fn();

    render(
      <EventCard
        event={mockEvent}
        enrolledCount={10}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onViewEnrolled={jest.fn()}
        onQuickEnroll={jest.fn()}
      />
    );

    fireEvent.click(screen.getByLabelText(`Editar ${mockEvent.titulo}`));
    expect(handleEdit).toHaveBeenCalledWith(mockEvent);

    fireEvent.click(screen.getByLabelText(`Eliminar ${mockEvent.titulo}`));
    expect(handleDelete).toHaveBeenCalledWith(mockEvent);
  });
});
