# Calibrar emociones · AulaVision PRO

Página para calibrar la detección de emociones de AulaVision desde el celular, **sin servidor ni sesión**.

- La IA (MediaPipe FaceLandmarker) corre en el teléfono; no se guardan fotos ni video.
- Por cada persona se guardan solo números (blendshapes y 5 medidas de la cara por gesto) en el teléfono (IndexedDB).
- **Exportar** genera `calibracion_AAAA-MM-DD_NN-personas.json` y lo comparte (WhatsApp, etc.). En AulaVision:
  cuadro 📱 Calibrar → **Importar archivo** → **Recalcular modelo**.
- Después de la primera visita funciona sin internet (service worker).

Licencias de terceros: MediaPipe Tasks Vision 0.10.21 (Apache 2.0, Google) en `vendor/tasks-vision/`;
fuentes DM Sans / DM Mono (SIL Open Font License, ver `vendor/fonts/LICENSE-dm-sans`).
