# Maqueta web de Feedback - Research

Prototipo estático y adaptable para visualizar la propuesta de plataforma propia de panelistas. La interfaz incluye vistas de resumen administrativo, estudios, panelistas, invitaciones, sorteos, panelista y cliente.

Los nombres, cifras, perfiles y configuraciones son ejemplos ficticios. La maqueta no tiene servidor de aplicación, autenticación, base de datos, envío de correos ni conexión con proveedores de encuestas.

## Ejecutar localmente

Se puede abrir `index.html` directamente en un navegador. Para probarla con un servidor local, ejecuta desde esta carpeta:

```powershell
Set-Location 'E:\Website Copilot\Feedback'
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Alojamiento futuro

Los archivos son HTML, CSS y JavaScript sin dependencias de compilación. La carpeta se puede publicar en un hosting estático. Para convertirla en la plataforma descrita en la propuesta será necesario diseñar e implementar por separado el backend, persistencia, autenticación, permisos, integraciones, correo y controles de privacidad y seguridad.
