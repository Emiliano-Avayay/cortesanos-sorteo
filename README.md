# Sorteo Día del Padre - Los Cortesanos

Landing de sorteo conectada directamente a Google Sheets mediante Google Apps Script.

## Cómo queda resuelto

Hay una sola landing. En el formulario, la persona elige a qué comunidad quiere unirse:

- Rafaela
- Esperanza

Según esa elección:

- Se guarda en la hoja `Participantes Rafaela` o `Participantes Esperanza`.
- El botón final manda al link de WhatsApp correspondiente.

## Archivos principales

- `index.html`: landing pública del sorteo.
- `config.js`: URL del Apps Script y links de WhatsApp por comunidad.
- `google-apps-script.gs`: código que se pega en Google Apps Script.

## Paso 1 - Crear el Google Sheet

1. Creá una planilla nueva en Google Sheets.
2. Ponele el nombre que quieras, por ejemplo `Sorteo Los Cortesanos`.
3. No hace falta crear columnas a mano: el script crea las hojas necesarias con estos encabezados.

```text
created_at
nombre_completo
telefono
acepta_compra
acepta_bases
acepta_comunicaciones
codigo_participacion
whatsapp_click
whatsapp_click_at
user_agent
```

## Paso 2 - Pegar el Apps Script

1. Dentro del Google Sheet, andá a `Extensiones -> Apps Script`.
2. Borrá el código que aparece por defecto.
3. Copiá todo el contenido de `google-apps-script.gs` y pegalo ahí.

## Paso 3 - Publicar el Apps Script

1. En Apps Script, tocá `Implementar -> Nueva implementación`.
2. En tipo, elegí `Aplicación web`.
3. Configurá:
   - `Ejecutar como`: `Yo`
   - `Quién tiene acceso`: `Cualquier persona`
4. Tocá `Implementar`.
5. Autorizá los permisos cuando Google lo pida.
6. Copiá la URL que termina en `/exec`.

## Paso 4 - Configurar el sitio

Editá `config.js`:

```js
window.GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx.../exec";

window.WHATSAPP_COMMUNITIES = {
  Rafaela: {
    label: "Rafaela",
    whatsappUrl: "https://chat.whatsapp.com/LINK_RAFAELA"
  },
  Esperanza: {
    label: "Esperanza",
    whatsappUrl: "https://chat.whatsapp.com/LINK_ESPERANZA"
  }
};
```

## Nombres de hojas

No renombres las pestañas a mano salvo que también cambies esos nombres dentro de `google-apps-script.gs`.

El script busca exactamente:

- `Participantes Rafaela`
- `Participantes Esperanza`

Si esas hojas no existen, las crea automáticamente.

Podés cambiar los nombres visibles de las columnas en Google Sheets. El Apps Script no los vuelve a pisar si la hoja ya existe. Mantené el mismo orden de columnas, porque el guardado se hace por posición.
