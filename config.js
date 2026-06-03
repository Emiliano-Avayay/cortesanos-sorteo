/* ============================================================
   CONFIGURACIÓN - Los Cortesanos / Sorteo Día del Padre
   ------------------------------------------------------------
   Editá SOLO este archivo después de publicar el Apps Script.

   1) GOOGLE_SCRIPT_URL:
      Es la URL del Web App de Google Apps Script.
      Ej: https://script.google.com/macros/s/AKfycbx.../exec

   2) WHATSAPP_COMMUNITIES:
      Acá van las comunidades disponibles. La landing le pide al
      cliente que elija una y usa ese link de WhatsApp.

   Mientras GOOGLE_SCRIPT_URL quede vacío o con "PEGA...", la página
   funciona en modo demo y no guarda participantes.
   ============================================================ */

window.GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyNBS_xwyjpykMUJUKtExLAgIFFGcajz4T0kVL-cvqUbgn2Keyh4MusfIQ25Vk8dEFp/exec";

window.WHATSAPP_COMMUNITIES = {
  Rafaela: {
    label: "Rafaela",
    whatsappUrl: "https://chat.whatsapp.com/CT2ePc7lQMmCAwsT53DyWy"
  },
  Esperanza: {
    label: "Esperanza",
    whatsappUrl: "https://chat.whatsapp.com/J7eBC6CyZ1gAGka3rX4GaO"
  }
};
