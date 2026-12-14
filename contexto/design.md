# Design — English for you

Fuente: Ficha 4D (S3, 2026-10-06) + decisiones posteriores. La IA propone, no decide. Nombre de la app: "English for you" (antes "English for Yuyi", D-023).

## Propuesta
Practicar inglés de negocio y tecnología en micro-sesiones (~30 s por tarjeta), sin presión ni culpa, con frases adaptadas a la profesión del usuario.

## Sistema visual
Definido el 2026-11-10 (referencia: estilo Quizlet, adaptado; D-022). Ver `contexto/design-system.md` y `contexto/tokens.json`. Resumen: violeta `#4255ff` como CTA, radios 8/16px, fuente Figtree, pasteles cyan/rosa/durazno solo en tarjetas de modo, feedback verde/ámbar y **sin rojo**.

## Tono
- Acompañante, no evaluador. Celebra el avance; nunca castiga la ausencia ni el error.
- Prohibido: "fallaste", "perdiste tu racha", "llevas X días sin practicar", rojos alarmantes, cuentas regresivas punitivas, urgencia artificial.
- Errores = oportunidad: "Casi. Escúchala otra vez" en lugar de "Incorrecto".
- Microcopy de apoyo en español; contenido de práctica en inglés.

## Modos de práctica
Dos opciones separadas en el inicio (D-011):
1. **Practicar tarjetas** (feature núcleo).
2. **English shadowing** (diálogos de equipo).

## Perfil por profesión (D-010)
- Pregunta opcional al inicio, editable después. Si se salta → perfil **General**.
- Perfiles:
  - **Desarrollador**
  - **Product Owner (PO)**
  - **Product designer**: rol estratégico enfocado a negocio; lidera a los diseñadores UX/UI.
  - **Diseñador UX/UI**: flujos, investigación, sistema de diseño, construcción de pantallas y flujos interactivos.
  - **QA**
  - **General**
- En tarjetas, el perfil **solo cambia la oración de ejemplo**. Palabras y formas verbales salen del CSV.
- En shadowing, el perfil define las situaciones de los diálogos.

## Tarjeta inteligente (feature núcleo)
Contenido, en jerarquía (orden aprobado, no alterar sin OK de la autora):
1. **Palabra clave** (inglés) + traducción.
2. **Guía de pronunciación.**
3. **Formas verbales** (solo si `tipo` = verbo / phrasal verb): base, 3.ª persona, pasado, participio, gerundio.
4. **Oración de ejemplo** en contexto laboral que incluye la palabra, adaptada al perfil.
5. **Acción:** el usuario **repite la oración** para avanzar.

Sustantivos, adjetivos, adverbios, expresiones: sin bloque de formas; tarjeta más corta.

Flujo: ver tarjeta → escuchar → repetir oración → avanzar a la siguiente. Debe completarse en ~30 s.

## English shadowing (D-011, D-012)
- Diálogos de 3–6 turnos en situaciones reales del perfil. El usuario escucha cada línea y la repite.
- **Tocar una palabra** muestra su significado en español (glosario).
- Admite jerga fuera del CSV; sus traducciones se verifican igual (D-006).
- Sin puntajes ni calificación; reintentos con mensajes de apoyo.
- Requiere audio. Validación de la repetición: pendiente.
- Situaciones iniciales propuestas (se pueden ajustar):
  - Desarrollador: daily standup, code review, reportar un bloqueo.
  - PO: priorizar backlog, negociar alcance con un stakeholder.
  - Product designer: alinear la visión de producto con negocio, presentar estrategia de diseño a stakeholders, guiar una critique con el equipo.
  - Diseñador UX/UI: presentar un flujo, recibir feedback en una design critique, compartir hallazgos de research, handoff a desarrollo.
  - QA: reportar un bug, confirmar criterios de aceptación.

Estructura de pantalla del shadowing: **por definir** antes de prototipar.

## Datos
- 1000 palabras, 5 niveles × 200: Básico 1, Básico 2, Intermedio 1, Intermedio 2, Avanzado.
- Columnas: `id,nivel,palabra,tipo,traduccion,tercera_persona,pasado,participio,gerundio`.
- El CSV **no** trae pronunciación ni oración de ejemplo → se generan con IA por perfil y se verifican.
- Shadowing: formato de diálogos y glosario por definir (después del perfil, D-013).
