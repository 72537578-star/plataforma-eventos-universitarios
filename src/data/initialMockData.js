export const INITIAL_EVENTS = [
  {
    id: 'evt-101',
    titulo: 'Congreso Internacional de Inteligencia Artificial y Ciencia de Datos',
    tipo: 'Conferencia',
    descripcion: 'Ponencias magistrales sobre modelos generativos, ética en IA y analítica predictiva aplicada a la investigación universitaria.',
    fecha: '2026-12-15',
    hora: '09:00',
    lugar: 'Auditorio Principal - Pabellón Central',
    ponente: 'Dra. Elena Mendoza',
    capacidad: 150,
    estado: 'Activo'
  },
  {
    id: 'evt-102',
    titulo: 'Taller Práctico de Desarrollo Frontend Moderno con React',
    tipo: 'Taller',
    descripcion: 'Construcción de Single Page Applications (SPA), manejo de estado, consumo de APIs REST con Axios y pruebas unitarias con Jest.',
    fecha: '2026-12-18',
    hora: '15:00',
    lugar: 'Laboratorio de Cómputo B-204',
    ponente: 'Ing. Carlos Paredes',
    capacidad: 40,
    estado: 'Activo'
  },
  {
    id: 'evt-103',
    titulo: 'Seminario de Metodología de la Investigación Científica',
    tipo: 'Seminario',
    descripcion: 'Estrategias de redacción de artículos indexados, gestores bibliográficos y diseño experimental para tesis de pregrado y posgrado.',
    fecha: '2026-12-22',
    hora: '11:00',
    lugar: 'Sala de Conferencias - Biblioteca Central',
    ponente: 'Dr. Roberto Salazar',
    capacidad: 80,
    estado: 'Activo'
  },
  {
    id: 'evt-104',
    titulo: 'Simposio de Ciberseguridad y Protección de Infraestructuras Críticas',
    tipo: 'Evento Académico',
    descripcion: 'Análisis de vulnerabilidades web, arquitectura Zero Trust y buenas prácticas de seguridad en entornos cloud universitarios.',
    fecha: '2027-01-10',
    hora: '10:00',
    lugar: 'Auditorio Facultad de Ingeniería',
    ponente: 'MSc. Valeria Quispe',
    capacidad: 120,
    estado: 'Programado'
  }
];

export const INITIAL_PARTICIPANTS = [
  {
    id: 'par-201',
    codigo: '20231045',
    nombres: 'Lucía Fernanda',
    apellidos: 'Gómez Torres',
    correo: 'lucia.gomez@universidad.edu.pe',
    rol: 'Estudiante',
    facultad: 'Ingeniería de Sistemas e Informática',
    telefono: '987654321'
  },
  {
    id: 'par-202',
    codigo: 'DOC-089',
    nombres: 'Jorge Luis',
    apellidos: 'Ramírez Huamán',
    correo: 'jorge.ramirez@universidad.edu.pe',
    rol: 'Docente',
    facultad: 'Ciencias Empresariales',
    telefono: '912345678'
  },
  {
    id: 'par-203',
    codigo: '20242012',
    nombres: 'Andrés Mateo',
    apellidos: 'Castro Ríos',
    correo: 'andres.castro@universidad.edu.pe',
    rol: 'Estudiante',
    facultad: 'Ingeniería Industrial',
    telefono: '945612378'
  }
];

export const INITIAL_REGISTRATIONS = [
  {
    id: 'reg-301',
    eventId: 'evt-101',
    participantId: 'par-201',
    fechaInscripcion: '2026-12-01T10:30:00Z',
    estadoAsistencia: 'Confirmado'
  },
  {
    id: 'reg-302',
    eventId: 'evt-101',
    participantId: 'par-202',
    fechaInscripcion: '2026-12-02T14:15:00Z',
    estadoAsistencia: 'Confirmado'
  },
  {
    id: 'reg-303',
    eventId: 'evt-102',
    participantId: 'par-201',
    fechaInscripcion: '2026-12-03T09:00:00Z',
    estadoAsistencia: 'Confirmado'
  },
  {
    id: 'reg-304',
    eventId: 'evt-103',
    participantId: 'par-203',
    fechaInscripcion: '2026-12-04T16:45:00Z',
    estadoAsistencia: 'Confirmado'
  }
];
