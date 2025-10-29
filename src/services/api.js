import { API_CONFIG } from './apiConfig';

const API_BASE = API_CONFIG.BASE_URL;
const INSTITUCION_ID = API_CONFIG.INSTITUCION_ID;

// Utilidad para manejar errores
async function fetchSeguro(url, options = {}) {
  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error en API:', error);
    throw error;
  }
}

// Obtener configuración de la institución
export async function obtenerConfigInstitucion(institucionId = INSTITUCION_ID) {
  return fetchSeguro(`${API_BASE}/institucion/${institucionId}/config`);
}

// Iniciar postulación
export async function iniciarPostulacion(datos) {
  return fetchSeguro(`${API_BASE}/postulacion/inicio`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...datos,
      institucionId: INSTITUCION_ID
    })
  });
}

// Completar postulación
export async function completarPostulacion(datos) {
  return fetchSeguro(`${API_BASE}/postulacion`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...datos,
      institucionId: INSTITUCION_ID
    })
  });
}

// Adjuntar documento
export async function adjuntarDocumento(postulacionId, documento) {
  return fetchSeguro(`${API_BASE}/postulacion/${postulacionId}/documento`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(documento)
  });
}

// Consultar estado por documento
export async function consultarEstado(documento) {
  return fetchSeguro(`${API_BASE}/postulacion/estado/${documento}`);
}

// Obtener expediente completo
export async function obtenerExpediente(applicationId) {
  return fetchSeguro(`${API_BASE}/postulante/${applicationId}`);
}

// Crear inscripción
export async function crearInscripcion(datos) {
  return fetchSeguro(`${API_BASE}/inscripcion`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...datos,
      institucionId: INSTITUCION_ID
    })
  });
}

// Consultar inscripción
export async function consultarInscripcion(enrollmentId) {
  return fetchSeguro(`${API_BASE}/inscripcion/${enrollmentId}`);
}

// Generar contrato
export async function generarContrato(enrollmentId) {
  return fetchSeguro(`${API_BASE}/inscripcion/${enrollmentId}/contrato`, {
    method: 'POST'
  });
}

// Listar postulaciones (Admin)
export async function listarPostulaciones(estado = null) {
  const url = estado 
    ? `${API_BASE}/institucion/${INSTITUCION_ID}/postulaciones?estado=${estado}`
    : `${API_BASE}/institucion/${INSTITUCION_ID}/postulaciones`;
  return fetchSeguro(url);
}

// Simulación de subida a Cloudinary (debes configurar tus credenciales)
export async function subirArchivo(file) {
  // NOTA: Configurar en producción con tus credenciales de Cloudinary
  // const CLOUDINARY_URL = 'https://api.cloudinary.com/v1_1/tu_cloud/upload';
  // const UPLOAD_PRESET = 'tu_preset';
  
  // Por ahora retornamos una URL simulada
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`https://storage.example.com/${file.name}`);
    }, 1000);
  });
  
  /* Implementación real de Cloudinary:
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  
  const res = await fetch(CLOUDINARY_URL, {
    method: 'POST',
    body: formData
  });
  const data = await res.json();
  return data.secure_url;
  */
}
