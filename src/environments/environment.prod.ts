export const environment = {
  production: true,
  apiUrl: 'https://just-tenderness-production.up.railway.app/',
  
  // ⚠️ NUNCA expongas keys en el frontend
  // Las llamadas a Gemini/YouTube go through backend (apiUrl/api/ia)
  aiProxyUrl: 'https://just-tenderness-production.up.railway.app/api/ia',
};
