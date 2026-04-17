export const environment = {
  production: true,
  apiUrl: 'http://localhost:9098/',
  // apiUrl: 'https://just-tenderness-production.up.railway.app/',  // URL corregida
  
  // ⚠️ NUNCA expongas keys en el frontend
  // Las llamadas a Gemini/YouTube van a través del backend (http://localhost:9098/api/ia)
  aiProxyUrl: 'http://localhost:9098/api/ia',
};
