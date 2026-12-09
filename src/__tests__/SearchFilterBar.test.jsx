import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchFilterBar from '../components/SearchFilterBar';

describe('Componente SearchFilterBar - Pruebas Unitarias', () => {
  test('dispara onSearchChange al escribir en el buscador', () => {
    const onSearchChange = jest.fn();
    render(
      <SearchFilterBar
        searchTerm=""
        onSearchChange={onSearchChange}
        selectedType="Todos"
        onTypeChange={jest.fn()}
        onClearFilters={jest.fn()}
      />
    );

    const input = screen.getByLabelText('Buscar eventos');
    fireEvent.change(input, { target: { value: 'React' } });
    expect(onSearchChange).toHaveBeenCalledWith('React');
  });

  test('dispara onTypeChange al seleccionar una categoría', () => {
    const onTypeChange = jest.fn();
    render(
      <SearchFilterBar
        searchTerm=""
        onSearchChange={jest.fn()}
        selectedType="Todos"
        onTypeChange={onTypeChange}
        onClearFilters={jest.fn()}
      />
    );

    const select = screen.getByLabelText('Filtrar por categoría');
    fireEvent.change(select, { target: { value: 'Taller' } });
    expect(onTypeChange).toHaveBeenCalledWith('Taller');
  });
});
