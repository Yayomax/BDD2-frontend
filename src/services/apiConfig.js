// Configuración de la API
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api/v1',
  INSTITUCION_ID: process.env.REACT_APP_INSTITUCION_ID || 'inst-001',
  TIMEOUT: 30000, // 30 segundos
};

// Verificar conexión con el backend
export async function verificarConexionBackend() {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}/institucion/${API_CONFIG.INSTITUCION_ID}/config`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('✅ Conexión con backend establecida:', data);
    return { success: true, data };
  } catch (error) {
    console.error('❌ Error conectando con backend:', error);
    return { success: false, error: error.message };
  }
}

// Headers comunes para todas las peticiones
export function getCommonHeaders() {
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
}

export default API_CONFIG;
