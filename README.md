# English for you — prototipo (entrega 1)

Registro simulado → nivel y rol → inicio con mapa de niveles → lección por tiempos verbales.
Sin instalación: HTML, CSS y JavaScript. Todo se guarda en el navegador.

## Abrir en localhost
- Doble clic en `iniciar.bat`, o en PowerShell dentro de esta carpeta:
  `npx.cmd http-server -p 8000 -c-1`
- Abre http://localhost:8000 en Google Chrome o Microsoft Edge.
- "Reiniciar demo" (arriba a la derecha en el inicio) vuelve al registro.

## Probar el modal de error del micrófono
- http://localhost:8000/?simular=sin-permiso (también: sin-soporte, sin-microfono, sin-red)

## Archivos
- `index.html`, `styles.css`, `app.js`: la app.
- `matcher.js`: compara lo dicho con lo esperado (palabra clave + 7 de cada 10 palabras). Pruebas: `node test-matcher.js`.
- `data/*.csv`: vocabulario y oraciones por rol. `data.js` se genera con `python build-data.py`.
