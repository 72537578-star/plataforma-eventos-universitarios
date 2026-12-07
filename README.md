# Plataforma Web de Gestión de Eventos Académicos (`UniEventos`)

Proyecto Final (Producto Académico N° 04 - Desarrollo de Aplicaciones Web) desarrollado en **React**, **React Router**, **Axios** y **Bootstrap 5**, con cobertura de pruebas unitarias, de integración (**Jest + React Testing Library**) y funcionales E2E (**Cypress**).

## Características Principales

### 1. Gestión de Eventos Académicos (CRUD Completo)
- **Registrar eventos:** Conferencias, talleres, seminarios y eventos académicos con control de aforo, ponente, fecha, hora y ubicación.
- **Visualizar eventos:** Tarjetas responsivas con barra de ocupación en tiempo real.
- **Buscar y filtrar:** Búsqueda instantánea por título, ponente o lugar y filtrado por categoría.
- **Actualizar y eliminar eventos:** Edición mediante modal validado y eliminación con confirmación.

### 2. Gestión de Participantes e Inscripciones
- **Registro de participantes:** Estudiantes y docentes con validación de duplicados por código universitario y correo institucional.
- **Inscripción en eventos:** Asignación directa validando cupos disponibles y evitando doble inscripción.
- **Consulta de inscritos:** Visualización detallada de la nómina de participantes por evento y opción de retiro.

## Arquitectura del Proyecto

```text
plataforma-eventos-universitarios/
├── cypress/
│   └── e2e/
│       └── gestion_eventos.cy.js     # Pruebas funcionales End-to-End
├── docs/
│   └── DOCUMENTO_TECNICO.md          # Entregable 2: Arquitectura, UX/UI, API y Testing
├── mock-api/
│   └── db.json                       # Base de datos JSON para API REST simulada
├── public/
│   └── index.html
├── src/
│   ├── __tests__/                    # Pruebas unitarias y de integración (Jest + RTL)
│   ├── components/                   # Componentes UI reutilizables
│   ├── context/                      # Estado global con React Context API
│   ├── data/                         # Datos semilla de respaldo local
│   ├── pages/                        # Vistas principales enrutadas con React Router
│   ├── services/                     # Capa de integración HTTP con Axios
│   ├── styles/                       # Estilos institucionales personalizados
│   ├── App.js                        # Configuración de rutas y layout principal
│   └── index.js
├── .env.example
├── .gitignore
├── cypress.config.js
└── package.json
```

## Instalación y Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar Frontend + API REST simulada (Recomendado):**
   ```bash
   npm run dev
   ```
   - Frontend React: `http://localhost:3000`
   - API REST (`json-server`): `http://localhost:4000`

   *(Nota: Si se ejecuta únicamente `npm start`, la aplicación cuenta con un mecanismo de respaldo automático en `localStorage` para garantizar operatividad inmediata).*

3. **Ejecutar pruebas unitarias y de integración:**
   ```bash
   npm test
   ```

4. **Ejecutar pruebas funcionales E2E con Cypress:**
   ```bash
   npm run cypress:open
   ```
