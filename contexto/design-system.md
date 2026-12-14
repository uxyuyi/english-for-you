# Sistema visual — English for you

Versión 1.0 · 2026-11-10
Referencia: estilo Quizlet (extracción Refero: MD + tokens.json + capturas), adaptado y corregido para English for you.
Tokens en `contexto/tokens.json`. Este documento manda si hay diferencias.

## Concepto
Un escritorio de estudio tranquilo: lienzo gris-blanco, tarjetas blancas, un solo acento violeta para la acción y cuatro pasteles solo para identificar modos o categorías. Nada grita, nada castiga.

## Decisiones tomadas (2026-11-10)
1. El violeta `#4255ff` **es el color del CTA** (botones principales, links, estados activos).
2. Corner radius: solo **8px** y **16px**. Sin pills. Excepción: botón de micrófono circular.
3. Feedback sin rojo: **verde** para logro, **ámbar** para "casi". Nunca rojo.
4. Pasteles de tarjeta: **cyan, rosa y durazno** (+ violeta claro).
5. Botón secundario: **outline** con el violeta del CTA.
6. Fuente gratuita en lugar de Hurme: **Figtree** (Google Fonts).
7. Estilos tipográficos renombrados por rol.

---

## 1. Color

### Marca y acción
| Token | Hex | Uso |
|---|---|---|
| `color-primary` | `#4255ff` | CTA, links, activos, foco, progreso |
| `color-primary-hover` | `#3445e6` | Hover del CTA |
| `color-primary-pressed` | `#2a39c7` | Pressed del CTA |
| `color-primary-soft` | `#edefff` | Fondo de seleccionado, hover de secundario, secciones teñidas |
| `color-on-primary` | `#ffffff` | Texto/ícono sobre violeta (contraste 5.8:1) |

### Texto
| Token | Hex | Uso |
|---|---|---|
| `color-text` | `#282e3e` | Títulos y texto principal |
| `color-text-secondary` | `#2e3856` | Texto de apoyo |
| `color-text-muted` | `#586380` | Metadatos, ayudas, etiquetas |
| `color-text-placeholder` | `#939bb4` | Solo placeholder y deshabilitado (no para texto que se deba leer) |

### Superficies y bordes
| Token | Hex | Uso |
|---|---|---|
| `color-bg` | `#f6f7fb` | Fondo de página |
| `color-surface` | `#ffffff` | Tarjetas, inputs, modales, barra superior |
| `color-surface-tinted` | `#edefff` | Paneles teñidos |
| `color-border` | `#d9dde8` | Bordes y divisores (nunca como relleno) |

### Pasteles de categoría (solo decorativos)
Fondo de tarjetas de modo/categoría. Nunca en botones, inputs ni texto. Texto encima siempre `color-text`.
| Token | Hex | Sugerencia de uso |
|---|---|---|
| `color-pastel-cyan` | `#9be3ff` | Practicar tarjetas |
| `color-pastel-pink` | `#ebacff` | English shadowing |
| `color-pastel-peach` | `#ffc890` | Niveles / repaso |
| `color-pastel-violet` | `#dbdfff` | Perfil / otros |

### Feedback (sin rojo)
| Token | Hex | Uso |
|---|---|---|
| `color-success` | `#12815a` | Ícono y texto de logro |
| `color-success-soft` | `#e3f8ee` | Fondo de mensaje de logro |
| `color-almost` | `#8a4b00` | Texto de "Casi" / intentar de nuevo |
| `color-almost-accent` | `#ffb862` | Ícono, borde o barra de "Casi" |
| `color-almost-soft` | `#fff1e0` | Fondo de mensaje "Casi" |
| `color-info` | `#4255ff` | Mensajes informativos (sobre `color-primary-soft`) |

Errores del sistema (sin micrófono, sin conexión) también usan la familia ámbar, con copy que explica cómo seguir. **No existe token rojo.**

---

## 2. Tipografía

Familia: **Figtree** (400, 600, 700). Alternativa: Nunito Sans.
`font-family: "Figtree", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;`

| Rol (nuevo) | Antes | Tamaño | Peso | Line-height | Uso |
|---|---|---|---|---|---|
| `display` | 4xl | 44px | 700 | 1.27 | Palabra clave de la tarjeta, títulos hero |
| `heading-1` | 3xl | 32px | 700 | 1.25 | Título de pantalla |
| `heading-2` | 2xl | 24px | 700 | 1.33 | Títulos de sección |
| `card-title` | xl-2 | 20px | 700 | 1.4 | Título de tarjeta de modo |
| `subheading` | xl-3 | 20px | 600 | 1.4 | Subtítulos, oración de ejemplo destacada |
| `lead` | xl | 20px | 400 | 1.4 | Texto introductorio, traducción |
| `body` | base | 16px | 400 | 1.63 | Párrafos |
| `body-ui` | base-4 | 16px | 400 | 1.5 | Texto de interfaz, listas, opciones |
| `body-strong` | base-3 | 16px | 700 | 1.5 | Énfasis puntual |
| `button` | base-2 | 16px | 600 | 1.5 | Botones grandes, valores de formas verbales |
| `button-sm` | sm | 14px | 600 | 1.43 | Botones pequeños, chips, tabs |
| `body-sm` | sm-2 | 14px | 400 | 1.43 | Ayudas, metadatos |
| `caption` | xs | 12px | 600 | 1.33 | Etiquetas, badges, rótulos de formas verbales |

Eliminados por duplicados: `xl-4` (21/700 → usar `card-title`) y `2xl-2` (24/600 → usar `heading-2`).
Reglas: párrafos siempre en 400; 700 solo en títulos y la palabra clave; nunca `#000` para texto.

---

## 3. Espaciado y forma

**Base 8px:** `space-8`, `16`, `24`, `32`, `40`, `48`, `64` (+ `space-4` solo para ajustes internos de íconos).

**Corner radius**
| Token | Valor | Dónde |
|---|---|---|
| `radius-sm` | 8px | Botones, inputs, chips, popovers, paneles internos, celdas |
| `radius-lg` | 16px | Tarjetas (tarjeta inteligente, tarjetas de modo), modales, banners |
| `radius-full` | 50% | **Única excepción:** botón de micrófono (circular) |

**Sombras**
| Token | Valor | Uso |
|---|---|---|
| `shadow-sm` | `0 2px 4px rgba(40,46,62,0.10)` | Botón principal, chips seleccionados |
| `shadow-md` | `0 4px 16px rgba(40,46,62,0.10)` | Tarjetas elevadas, barra superior, popovers |

Nunca apilar sombras. **Layout:** ancho máx. 1200px (web); en móvil, márgenes laterales de 16px. Padding de tarjeta 24px (16px en móvil).

**Foco (accesibilidad):** `outline: 2px solid #4255ff; outline-offset: 2px;` en todo elemento interactivo. Áreas táctiles de mínimo 44×44px.

---

## 4. Componentes

### Botones
| Variante | Default | Hover | Pressed | Disabled |
|---|---|---|---|---|
| **Primario** | fondo `#4255ff`, texto blanco, `shadow-sm` | `#3445e6` | `#2a39c7` | fondo `#edefff`, texto `#939bb4`, sin sombra |
| **Secundario (outline)** | fondo transparente, borde 1.5px `#4255ff`, texto `#4255ff` | fondo `#edefff` | fondo `#dbdfff` | borde `#d9dde8`, texto `#939bb4` |
| **Link (ghost)** | texto `#4255ff`, sin fondo | subrayado | `#2a39c7` | `#939bb4` |

Tamaños: grande 48px de alto, padding 12×24, `button`; pequeño 36px, padding 8×16, `button-sm`. Radio 8px. Un solo primario por pantalla.

### Input
Fondo blanco, borde 1px `#d9dde8`, radio 8px, alto 48px, padding 12×16, `body-ui`. Placeholder `#939bb4`. Foco: borde `#4255ff` + anillo de foco. Ayuda debajo en `body-sm` `#586380`.

### Tarjeta de modo (inicio)
Fondo pastel, radio 16px, padding 24px. Título `card-title` centrado arriba. Panel blanco interno con radio 8px que muestra una vista previa del modo. Toda la tarjeta es tocable; hover `shadow-md`.

### Tarjeta inteligente (feature núcleo)
Fondo blanco, radio 16px, `shadow-md`, padding 24px. Respeta el orden aprobado:
1. Palabra clave en `display` + traducción en `lead` `#586380`.
2. Guía de pronunciación en `body-ui` `#586380` + botón de audio.
3. Formas verbales (solo verbos) — ver componente.
4. Oración de ejemplo en `subheading`, con la palabra clave resaltada en `#4255ff`.
5. Botón de micrófono para repetir.

### Botón de audio (escuchar)
Botón secundario pequeño con ícono de bocina + "Escuchar". Mientras suena: ícono animado y texto "Reproduciendo".

### Botón de micrófono (repetir)
64×64px, circular (`radius-full`, única excepción a 8/16), centrado debajo de la oración. Etiqueta debajo en `body-sm`.
| Estado | Aspecto | Copy |
|---|---|---|
| Listo | fondo `#4255ff`, ícono blanco | "Toca y repite la oración" |
| Escuchando | fondo `#4255ff` + onda de audio violeta animada al lado | "Te escucho…" |
| Procesando | fondo `#edefff`, spinner violeta | "Un momento" |
| Logrado | fondo `#12815a`, ícono check | "¡Bien dicho!" |
| Casi | fondo `#4255ff`, ícono y texto blanco (el ámbar va en el mensaje de feedback) | "Casi. Escúchala otra vez" |
| Sin permiso | fondo `#edefff`, ícono tachado `#939bb4` | "Activa el micrófono para practicar" + link |

### Onda de audio
Barras verticales de 2px en `#4255ff` sobre blanco, alto máx. 32px (referencia: tarjeta "Record Lecture").

### Formas verbales
Grid de 5 celdas (2 columnas en móvil, 5 en web). Cada celda: fondo `#f6f7fb`, radio 8px, padding 8×12. Rótulo en `caption` `#586380` (Base, 3.ª persona, Pasado, Participio, Gerundio) y valor en `button` `#282e3e`.

### Chip de glosario (shadowing)
La palabra tocable lleva subrayado punteado `#4255ff`. Al tocar: fondo `#edefff` en la palabra y popover blanco, radio 8px, `shadow-md`, con la palabra en `body-strong` y el significado en `body-sm`.

### Chip de perfil (selección)
Alto 40px, radio 8px, borde 1px `#d9dde8`, texto `button-sm`. Seleccionado: fondo `#edefff`, borde `#4255ff`, texto `#4255ff`, check.

### Progreso
Barra de 8px de alto, radio 8px, fondo `#edefff`, relleno `#4255ff`. Texto acompañante en `body-sm`: "Tarjeta 3 de 10". Sin cuentas regresivas ni rachas.

### Mensaje de feedback (banner)
Radio 16px, padding 16px, ícono + texto `body-ui`.
- Logro: fondo `#e3f8ee`, ícono/texto `#12815a`.
- Casi: fondo `#fff1e0`, ícono y texto `#8a4b00` (sin borde lateral).
- Info: fondo `#edefff`, texto `#282e3e`, ícono `#4255ff`.

### Barra superior
Fondo blanco, alto 56px, `shadow-md`. Logo a la izquierda en `#4255ff`; acciones a la derecha. En práctica: botón volver + progreso.

### Toast
Fondo `#282e3e`, texto blanco `body-sm`, radio 8px, abajo al centro, 3 s.

---

## 5. Hacer / No hacer
**Hacer**
- Violeta solo para acción y estado activo; un primario por pantalla.
- Tarjetas blancas sobre el fondo `#f6f7fb`.
- Pasteles solo en tarjetas de modo/categoría.
- Celebrar con verde; acompañar el error con ámbar y un "Casi".

**No hacer**
- Rojo, en ningún estado.
- Radios distintos de 8 y 16px (salvo el micrófono circular).
- `#d9dde8` como relleno, ni `#939bb4` para texto que se deba leer.
- Contadores regresivos, rachas perdidas o urgencia.

## 6. Pendiente
- Íconos: elegir set de línea (sugerencia: Lucide, trazo 1.75px, 20px).
- Modo oscuro: fuera del alcance v1.
