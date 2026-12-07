# Examen: Plataforma UniEventos

**Asignatura:** Desarrollo de Aplicaciones Web  
**Temas:** React, React Router, Axios, Bootstrap, API REST y pruebas automatizadas  
**Duración sugerida:** 90 minutos  
**Puntaje total:** 20 puntos

## Instrucciones

- Lee cada pregunta antes de responder.
- Responde con claridad y fundamenta tus decisiones técnicas.
- En la sección práctica, puedes escribir código o describir los cambios necesarios.
- No se permite consultar el solucionario durante la evaluación.

## I. Opción múltiple — 5 puntos

**1.** ¿Qué función cumple React Router en UniEventos?

A. Almacena los eventos en una base de datos.  
B. Permite navegar entre vistas de la aplicación según la ruta.  
C. Ejecuta las pruebas E2E.  
D. Sustituye a Axios para hacer peticiones HTTP.

**2.** ¿Qué responsabilidad corresponde a Axios en esta aplicación?

A. Aplicar estilos responsivos.  
B. Gestionar rutas del navegador.  
C. Realizar solicitudes HTTP a la API REST.  
D. Renderizar componentes React.

**3.** Según la configuración descrita, ¿en qué puerto se ejecuta json-server?

A. 3000  
B. 4000  
C. 5000  
D. 8080

**4.** ¿Cuál es el propósito principal de Cypress en este proyecto?

A. Ejecutar pruebas funcionales de extremo a extremo.  
B. Crear los componentes de interfaz.  
C. Administrar el estado global.  
D. Generar los datos semilla.

**5.** ¿Qué debe validar la aplicación al inscribir a una persona en un evento?

A. Que el evento tenga una imagen.  
B. Que haya cupos disponibles y no exista una inscripción duplicada.  
C. Que la persona sea docente.  
D. Que el evento se haya creado el mismo día.

## II. Respuesta breve — 5 puntos

**6.** Explica la diferencia entre las pruebas unitarias/de integración con Jest y React Testing Library, y las pruebas E2E con Cypress.

**7.** Describe cómo se puede ejecutar el frontend junto con la API simulada usando los scripts disponibles en `package.json`.

**8.** ¿Qué problema resuelve el mecanismo de respaldo con `localStorage` cuando json-server no está disponible?

**9.** Menciona dos validaciones que deberían aplicarse al registrar participantes y explica por qué son importantes.

**10.** Propón dos criterios de búsqueda o filtrado útiles para encontrar eventos y explica cómo mejorarían la experiencia de usuario.

## III. Desarrollo práctico — 10 puntos

**11. CRUD de eventos — 3 puntos**  
Describe el flujo que implementarías para editar un evento existente: desde la selección del evento hasta la actualización de los datos y la interfaz. Incluye cómo manejarías errores de validación.

**12. Inscripción y control de aforo — 3 puntos**  
Escribe pseudocódigo o explica los pasos para inscribir a un participante. La solución debe impedir inscripciones duplicadas y evitar que se supere el aforo.

**13. Pruebas automatizadas — 2 puntos**  
Diseña dos casos de prueba para la aplicación: uno para una operación válida y otro para un escenario de error. Indica qué herramienta usarías y qué resultado esperarías.

**14. Diagnóstico de API — 2 puntos**  
Al guardar un evento, la interfaz no refleja el cambio y la solicitud HTTP falla. Explica cuatro aspectos que revisarías para localizar el problema, incluyendo al menos uno del frontend y uno de la API.

## Criterios de evaluación

- Comprensión de la arquitectura y las tecnologías: **5 puntos**.
- Claridad y precisión de las respuestas: **5 puntos**.
- Correctitud de la lógica de negocio propuesta: **6 puntos**.
- Cobertura y pertinencia de los casos de prueba: **2 puntos**.
- Capacidad de diagnóstico: **2 puntos**.

**Puntaje obtenido:** ______ / 20
