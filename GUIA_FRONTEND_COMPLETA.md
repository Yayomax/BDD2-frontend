# 📚 Guía Completa para Frontend - EduScale

## 🎯 Resumen Ejecutivo

**EduScale** es una plataforma SaaS white-label para admisiones educativas que soporta **1M de inscripciones simultáneas**. 

- **Backend**: Spring Boot + MongoDB + Redis + Neo4j
- **API Base**: `http://localhost:8080/api/v1`
- **Objetivo**: Gestionar postulaciones e inscripciones con personalización por institución

---

# 📋 PARTE 1: CONTEXTO DEL PROYECTO

## ¿Qué hace la plataforma?

Cubre 3 fases del ciclo de vida del alumno:

1. **Fase A - Interés**: Usuario inicia postulación (`POST /postulacion/inicio`)
2. **Fase B - Admisiones**: Completa formulario y adjunta documentos (`POST /postulacion`)
3. **Fase C - Inscripción**: Si es aceptado, se inscribe y genera contrato (`POST /inscripcion`)

## 🎨 White-Label: Branding por Institución

Cada institución tiene su propia configuración visual:

```javascript
// Obtener configuración
const res = await fetch('http://localhost:8080/api/v1/institucion/inst-001/config');
const config = await res.json();

// Aplicar colores dinámicamente
document.documentElement.style.setProperty('--color-primario', config.colores.primario);
document.getElementById('logo').src = config.logoUrl;
document.getElementById('titulo').textContent = config.textos.tituloPrincipal;
```

**Response ejemplo**:
```json
{
  "logoUrl": "https://www.uba.ar/logo.png",
  "colores": { "primario": "#003D7A", "secundario": "#FFC600" },
  "textos": { "tituloPrincipal": "Bienvenido a UBA" }
}
```

---

# 🔄 PARTE 2: FLUJOS PRINCIPALES

## Flujo 1: Postulación Completa

### 1. Iniciar Postulación
```javascript
const res = await fetch('http://localhost:8080/api/v1/postulacion/inicio', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    documento: '12345678',
    email: 'juan@email.com',
    institucionId: 'inst-001'
  })
});
const data = await res.json();
// { applicationId: "app-uuid-1234", status: "postulando" }
localStorage.setItem('applicationId', data.applicationId);
```

### 2. Completar Postulación

**⚠️ IMPORTANTE**: Sube archivos a storage externo (Cloudinary/S3) primero, luego envía URLs.

```javascript
// Subir archivo a Cloudinary (ejemplo)
async function subirArchivo(file) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', 'tu_preset');
  
  const res = await fetch('https://api.cloudinary.com/v1_1/tu_cloud/upload', {
    method: 'POST',
    body: formData
  });
  const data = await res.json();
  return data.secure_url;
}

// Completar postulación
const certificadoUrl = await subirArchivo(certificadoFile);

const res = await fetch('http://localhost:8080/api/v1/postulacion', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    applicationId: localStorage.getItem('applicationId'),
    institucionId: 'inst-001',
    postulante: {
      nombre: 'Juan',
      apellido: 'Pérez',
      documento: '12345678'
    },
    respuestas: {
      carrera: 'Ingeniería',
      promedio: '8.5'
    },
    adjuntos: [
      { nombre: 'certificado.pdf', url: certificadoUrl }
    ]
  })
});
```

### 3. Consultar Estado
```javascript
const res = await fetch('http://localhost:8080/api/v1/postulacion/estado/12345678');
const data = await res.json();
// { documento: "12345678", status: "aceptado" }
// Estados: "postulando", "en_revision", "aceptado", "rechazado"
```

### 4. Ver Expediente Completo
```javascript
const res = await fetch('http://localhost:8080/api/v1/postulante/app-uuid-1234');
if (res.status === 404) {
  alert('No encontrado');
  return;
}
const data = await res.json();
// { id, postulante, respuestas, adjuntos, status, institucionId }
```

---

## Flujo 2: Inscripción y Contrato

### 1. Crear Inscripción (cuando postulación fue aceptada)
```javascript
const res = await fetch('http://localhost:8080/api/v1/inscripcion', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    postulanteId: 'app-uuid-1234',
    institucionId: 'inst-001',
    datosContrato: {
      fechaInicio: '2025-03-01',
      duracion: '4 años'
    }
  })
});
const data = await res.json();
// { enrollmentId: "enr-uuid-5678", status: "completa", contratoUrl: null }
```

### 2. Generar Contrato (Asíncrono)
```javascript
// Iniciar generación
await fetch('http://localhost:8080/api/v1/inscripcion/enr-uuid-5678/contrato', {
  method: 'POST'
});
// Response: { enrollmentId, status: "generando" }

// Hacer polling hasta que esté listo
async function esperarContrato(enrollmentId) {
  const res = await fetch(`http://localhost:8080/api/v1/inscripcion/${enrollmentId}`);
  const data = await res.json();
  
  if (data.contratoUrl) {
    window.open(data.contratoUrl, '_blank');
  } else {
    setTimeout(() => esperarContrato(enrollmentId), 2000);
  }
}

esperarContrato('enr-uuid-5678');
```

---

## Flujo 3: Panel Admin (Listar Postulaciones)

```javascript
const institucionId = 'inst-001';
const estado = 'aceptado'; // opcional

const url = `http://localhost:8080/api/v1/institucion/${institucionId}/postulaciones?estado=${estado}`;
const res = await fetch(url);
const data = await res.json();
// { institucionId, estado, postulaciones: [...] }

data.postulaciones.forEach(p => {
  console.log(p.postulante.nombre, p.status);
});
```

---

# 📍 PARTE 3: REFERENCIA RÁPIDA DE ENDPOINTS

| Método | Endpoint | Descripción | Response |
|--------|----------|-------------|----------|
| `POST` | `/postulacion/inicio` | Iniciar postulación | `{ applicationId, status }` |
| `POST` | `/postulacion` | Completar postulación | `{ id }` |
| `POST` | `/postulacion/{id}/documento` | Adjuntar documento | `{ postulacionId, adjuntos }` |
| `GET` | `/postulacion/estado/{documento}` | Estado por documento | `{ documento, status }` |
| `GET` | `/postulante/{id}` | Expediente completo | `{ id, postulante, ... }` |
| `POST` | `/inscripcion` | Crear inscripción | `{ enrollmentId, status }` |
| `GET` | `/inscripcion/{id}` | Consultar inscripción | `{ enrollmentId, contratoUrl }` |
| `POST` | `/inscripcion/{id}/contrato` | Generar contrato | `{ enrollmentId, status }` |
| `GET` | `/institucion/{id}/config` | Config de branding | `{ logoUrl, colores, textos }` |
| `GET` | `/institucion/{id}/postulaciones` | Listar postulaciones | `{ postulaciones: [...] }` |

---

# 💡 PARTE 4: TIPS Y BUENAS PRÁCTICAS

## 1. Manejo de Errores
```javascript
async function fetchSeguro(url, options) {
  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error:', error);
    alert('Error de conexión');
    return null;
  }
}
```

## 2. Variable de Entorno para API
```javascript
const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/v1';
```

## 3. CSS Variables para Theming
```css
:root {
  --color-primario: #003D7A;
  --color-secundario: #FFC600;
}

.btn-primary {
  background-color: var(--color-primario);
}
```

## 4. HTTP Status Codes
- `200`: OK (GET exitoso)
- `201`: Created (POST exitoso)
- `202`: Accepted (procesamiento asíncrono)
- `404`: Not Found
- `500`: Error del servidor

---

# 🏗️ PARTE 5: ARQUITECTURA BACKEND (Info Técnica)

## Stack
- **Spring Boot 3.5.7** (Java 17)
- **MongoDB**: Expedientes flexibles
- **Redis**: Caché y sesiones
- **Neo4j**: Relaciones (grafo)

## Persistencia Políglota
| Dato | Base | Por qué |
|------|------|---------|
| Validación inicial | Redis | Velocidad |
| Expediente completo | MongoDB | Flexibilidad |
| Relaciones | Neo4j | Grafos |

---

# 🚀 PARTE 6: EJEMPLO REACT COMPLETO

```jsx
import React, { useState, useEffect } from 'react';

const API = 'http://localhost:8080/api/v1';

function App() {
  const [config, setConfig] = useState(null);
  const [applicationId, setApplicationId] = useState('');

  useEffect(() => {
    fetch(`${API}/institucion/inst-001/config`)
      .then(res => res.json())
      .then(data => {
        setConfig(data);
        document.documentElement.style.setProperty('--color-primario', data.colores.primario);
      });
  }, []);

  const iniciarPostulacion = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API}/postulacion/inicio`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        documento: e.target.documento.value,
        email: e.target.email.value,
        institucionId: 'inst-001'
      })
    });
    const data = await res.json();
    setApplicationId(data.applicationId);
    alert(`ID: ${data.applicationId}`);
  };

  if (!config) return <div>Cargando...</div>;

  return (
    <div>
      <img src={config.logoUrl} alt="Logo" />
      <h1>{config.textos.tituloPrincipal}</h1>
      
      <form onSubmit={iniciarPostulacion}>
        <input name="documento" placeholder="Documento" required />
        <input name="email" type="email" placeholder="Email" required />
        <button type="submit">Iniciar Postulación</button>
      </form>
      
      {applicationId && <p>Tu ID: {applicationId}</p>}
    </div>
  );
}

export default App;
```

---

# 📞 RESUMEN FINAL

1. **Obtén config de institución** al cargar la página
2. **Aplica branding** (colores, logo, textos)
3. **Inicia postulación** con documento/email
4. **Completa postulación** (sube archivos a storage externo primero)
5. **Consulta estado** periódicamente
6. **Si aceptado**: crea inscripción y genera contrato
7. **Usa polling** para contratos (proceso asíncrono)

---

**Dudas técnicas**: Consulta al equipo de backend
**Base URL Local**: http://localhost:8080/api/v1
