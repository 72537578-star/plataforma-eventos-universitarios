# Documento Técnico - Plataforma Web de Gestión de Eventos Académicos

## 1. Arquitectura del Proyecto
La aplicación sigue una **arquitectura modular basada en componentes (SPA - Single Page Application)** implementada con React 18:
- **Capa de Presentación (`src/pages` y `src/components`):** Componentes funcionales desacoplados y reutilizables estilizados con Bootstrap 5.
- **Capa de Estado Global (`src/context/AppContext.js`):** Centraliza el estado de eventos, participantes e inscripciones mediante React Context API y Hooks (`useState`, `useEffect`, `useCallback`).
- **Capa de Servicios e Integración (`src/services`):** Encapsula las peticiones HTTP REST (`GET`, `POST`, `PUT`, `DELETE`) mediante **Axios**, incluyendo interceptores de solicitud/respuesta y un mecanismo de tolerancia a fallos (`localStorage` fallback).
- **Enrutamiento (`src/App.js`):** Navegación declarativa SPA mediante **React Router v6**.

## 2. Diseño UX/UI
- **Identidad Visual Universitaria:** Paleta institucional basada en azul marino (`#0d3b66`), azul académico (`#1d6fa5`) y acentos ámbar/verde para estados de disponibilidad.
- **Diseño Responsivo (Mobile-First):** Grillas adaptables de Bootstrap (`Container`, `Row`, `Col`) que garantizan usabilidad en dispositivos móviles, tablets y escritorio.
- **Feedback Inmediato:** Indicadores visuales de ocupación (`ProgressBar`), insignias de cupos disponibles, alertas dinámicas de confirmación/error y modales de confirmación para acciones destructivas.

## 3. Componentes React Principales
- `NavbarMenu`: Barra de navegación principal con indicador de estado de conexión con la API REST.
- `SearchFilterBar`: Barra reutilizable de búsqueda textual y filtrado por categoría académica.
- `EventCard`: Tarjeta de evento con métricas de aforo y acciones rápidas (inscribir, ver inscritos, editar, eliminar).
- `EventFormModal`: Formulario modal controlado para creación y edición de eventos.
- `EnrolledListModal`: Tabla modal para auditar y gestionar los participantes inscritos en un evento específico.

## 4. Integración con API REST (Axios)
Endpoints consumidos desde `apiClient.js`:
- `GET /events`, `POST /events`, `PUT /events/:id`, `DELETE /events/:id`
- `GET /participants`, `POST /participants`
- `GET /registrations`, `POST /registrations`, `DELETE /registrations/:id`

## 5. Estrategia de Pruebas y Calidad
- **Pruebas Unitarias (`Jest` + `React Testing Library`):** Validan renderizado condicional, bloqueo de botones por aforo completo y eventos de usuario en `EventCard` y `SearchFilterBar`.
- **Pruebas de Integración (`IntegrationFlow.test.jsx`):** Verifican la interacción completa entre rutas, formularios, estado global (`AppContext`) y persistencia de datos.
- **Pruebas Funcionales E2E (`Cypress`):** Simulan el recorrido completo de un usuario real desde la creación de un evento hasta la inscripción de un estudiante.
