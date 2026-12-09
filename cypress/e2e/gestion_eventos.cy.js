describe('Pruebas Funcionales E2E - Plataforma UniEventos', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Flujo E2E completo: Crear evento, registrar participante e inscribirlo', () => {
    // 1. Verificar Dashboard
    cy.contains('Panel de Gestión Académica').should('be.visible');

    // 2. Ir a Eventos y crear uno nuevo
    cy.contains('a', 'Eventos').click();
    cy.contains('button', 'Registrar Evento').click();

    cy.get('#eventTitulo').type('Taller E2E con Cypress y React');
    cy.get('#eventTipo').select('Taller');
    cy.get('#eventPonente').type('Ing. Sofía Mendoza');
    cy.get('#eventLugar').type('Lab 301');
    cy.get('#eventFecha').type('2026-12-30');
    cy.get('#eventCapacidad').clear().type('30');
    cy.get('button[type="submit"]').click();

    cy.contains('Taller E2E con Cypress y React').should('be.visible');

    // 3. Registrar un participante
    cy.contains('a', 'Participantes').click();
    cy.get('#partCodigo').type('20268888');
    cy.get('#partNombres').type('Diego');
    cy.get('#partApellidos').type('Alvarez Prado');
    cy.get('#partCorreo').type('diego.alvarez@universidad.edu.pe');
    cy.contains('button', 'Guardar Participante').click();

    cy.contains('Diego Alvarez Prado').should('be.visible');

    // 4. Inscribir participante en el evento creado
    cy.contains('a', 'Inscripciones').click();
    cy.get('#selectEvento').select('Taller E2E con Cypress y React (0/30 cupos)');
    cy.get('#selectParticipante').select('[20268888] Diego Alvarez Prado (Estudiante)');
    cy.contains('button', 'Confirmar Inscripción').click();

    cy.contains('Inscripción registrada exitosamente').should('be.visible');
    cy.contains('td', '20268888').should('be.visible');
  });
});
