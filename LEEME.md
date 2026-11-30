# Nuestra Historia · calendario virtual

## Cómo probarlo
1. Abre la carpeta en VS Code e instala la extensión **Live Server**, clic derecho en `index.html` → "Open with Live Server".
   (También sirve `py -m http.server` dentro de la carpeta y abrir http://localhost:8000).
2. Clave de entrada: `03052025` (o `29032025`). También acepta `030525`.
3. Para ver todo desbloqueado: añade `?prueba=1` a la dirección. Verás un aviso con los días que aún tienen `[[texto pendiente]]`.
4. Para borrar lo abierto/canjeado de tu navegador: `?reset=1`.

## Qué editar
- **Todo el contenido** está en `js/dias.js`. Reemplaza lo que esté entre `[[corchetes]]`.
- En `CONFIG` de ese archivo: tu firma, las claves, y tu número de WhatsApp (con código de país, ej. `51987654321`) para que los cupones te avisen al canjearse.

## Qué subir (con estos nombres, o cámbialos en dias.js)
- `media/fotos/esq1.jpg ... esq6.jpg` → fotos de las esquinas (esq5 y esq6 solo se ven en PC)
- `media/fotos/dia2.jpg`, `dia10.jpg`, `tl1.jpg ... tl5.jpg`
- `media/audios/dia4.mp3`, `dia9.mp3`, `dia17.mp3`
- `media/videos/dia6.mp4`, `dia12.mp4`, `dia19.mp4`, `dia24.mp4` (comprímelos a 720p)
- `media/musica.mp3` → música de fondo (opcional)

## Publicarlo
Arrastra la carpeta completa a https://app.netlify.com/drop y te da un link. Pásale el link y la clave.
