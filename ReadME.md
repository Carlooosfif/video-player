# Custom HTML5 Video Player – JavaScript30

## Descripción del reto

Este proyecto es una implementación del reto **“Custom HTML5 Video Player” (Day 11)** del curso **JavaScript30 de Wes Bos**.  
El objetivo principal es construir un reproductor de video con controles personalizados usando únicamente **HTML, CSS y JavaScript vanilla**, sin frameworks.

## Objetivo del reto

- Manipular el elemento `<video>` mediante JavaScript.
- Crear controles personalizados de reproducción: play/pausa, saltos de tiempo, volumen, velocidad de reproducción.
- Actualizar la interfaz de usuario en tiempo real (barra de progreso, tiempo transcurrido y duración).
- Practicar buenas prácticas de estructura y organización de código en proyectos web simples.

## Tecnologías utilizadas

- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
- **Git & GitHub**
- (Opcional) **VS Code + Live Server** para desarrollo local

## Funcionalidades principales

- Reproducir / pausar el video haciendo clic en el video o en el botón de play.
- Botones para avanzar y retroceder algunos segundos (`data-skip`).
- Control de volumen mediante un `input range`.
- Control de velocidad de reproducción (0.5x a 2x).
- Barra de progreso que se actualiza en tiempo real y permite hacer *scrub* (ir a una parte del video al hacer clic).
- Visualización de:
  - Tiempo actual del video.
  - Duración total formateada en `mm:ss`.
- Atajo de teclado: tecla **Espacio** para reproducir/pausar.

## Estructura del proyecto

```text
.
├─ index.html
├─ css/
│   └─ styles.css
├─ js/
│   └─ main.js
└─ assets/
    └─ video.mp4
