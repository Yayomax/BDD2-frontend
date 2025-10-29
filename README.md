# EduScale - Frontend

Frontend de la plataforma EduScale, un sistema SaaS white-label para admisiones e inscripciones educativas.

## 🚀 Características

- **White-Label**: Personalización por institución (colores, logo, textos)
- **Flujo Completo**: Postulación → Revisión → Inscripción → Contrato
- **Responsive**: Diseño adaptable con Tailwind CSS
- **Multi-fase**: Soporta el ciclo completo del proceso de admisiones

## 🛠️ Stack Tecnológico

- **React** 18.2
- **React Router** 6.20
- **Redux Toolkit** - Gestión de estado global
- **React Redux** - Integración de Redux con React
- **Tailwind CSS** 3.3
- **JavaScript** (ES6+)

## 📋 Requisitos Previos

- Node.js 16 o superior
- npm 8 o superior
- Backend de EduScale corriendo en `http://localhost:8080`

## 🔧 Instalación

1. **Instalar dependencias**:
```bash
npm install
```

2. **Configurar variables de entorno**:
Edita el archivo `.env` si es necesario:
```env
REACT_APP_API_URL=http://localhost:8080/api/v1
REACT_APP_INSTITUCION_ID=inst-001
```

3. **Iniciar en modo desarrollo**:
```bash
npm start
```

La aplicación se abrirá en `http://localhost:3000`

## 📦 Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm build` - Crea el build de producción
- `npm test` - Ejecuta los tests
- `npm eject` - Expone la configuración de webpack (irreversible)

## 🗂️ Estructura del Proyecto

```
frontend-tpo/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Layout.js            # Layout principal con header y footer
│   │   └── BackendStatus.js     # Indicador de conexión con backend
│   ├── pages/
│   │   ├── Home.js              # Página principal
│   │   ├── Postulacion.js       # Formulario de postulación
│   │   ├── Estado.js            # Consulta de estado
│   │   ├── Inscripcion.js       # Proceso de inscripción
│   │   └── Admin.js             # Panel administrativo
│   ├── services/
│   │   ├── api.js               # Servicios de API
│   │   └── apiConfig.js         # Configuración y verificación de API
│   ├── store/
│   │   ├── store.js             # Configuración del store Redux
│   │   └── slices/
│   │       ├── institucionSlice.js   # Estado de institución
│   │       ├── postulacionSlice.js   # Estado de postulaciones
│   │       ├── inscripcionSlice.js   # Estado de inscripciones
│   │       └── adminSlice.js         # Estado del panel admin
│   ├── App.js                   # Componente principal con rutas
│   ├── index.js                 # Punto de entrada con Redux Provider
│   └── index.css                # Estilos globales + Tailwind
├── .env
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎯 Funcionalidades Principales

### 1. Home (`/`)
- Página de bienvenida con información de la institución
- Navegación a las diferentes secciones
- Información del proceso de admisión

### 2. Postulación (`/postulacion`)
- **Paso 1**: Iniciar postulación con documento y email
- **Paso 2**: Completar datos personales y académicos
- **Subida de archivos**: Soporte para adjuntar documentos
- Confirmación con ID de postulación

### 3. Consultar Estado (`/estado`)
- Consulta por número de documento
- Visualización del estado actual
- Ver expediente completo
- Estados: Postulando, En Revisión, Aceptado, Rechazado

### 4. Inscripción (`/inscripcion`)
- Crear inscripción con Application ID
- Generar contrato educativo (asíncrono)
- Polling para esperar generación de contrato
- Descarga del contrato generado

### 5. Panel Admin (`/admin`)
- Lista de todas las postulaciones
- Estadísticas por estado
- Filtros por estado
- Tabla con información detallada

## 🔄 Gestión de Estado con Redux

El frontend utiliza **Redux Toolkit** para gestionar el estado global de la aplicación.

### Slices de Estado

1. **institucionSlice** - Configuración white-label
   - `config`: Configuración de la institución (logo, colores, textos)
   - `loading`: Estado de carga
   - `error`: Errores de carga

2. **postulacionSlice** - Gestión de postulaciones
   - `applicationId`: ID de la postulación actual
   - `estado`: Estado de la postulación consultada
   - `expediente`: Expediente completo del postulante
   - `loading`, `error`, `mensaje`: Estados de UI

3. **inscripcionSlice** - Gestión de inscripciones
   - `enrollmentId`: ID de la inscripción
   - `contratoUrl`: URL del contrato generado
   - `generandoContrato`: Estado de generación del contrato
   - `loading`, `error`, `mensaje`: Estados de UI

4. **adminSlice** - Panel administrativo
   - `postulaciones`: Lista de postulaciones
   - `filtroEstado`: Filtro actual
   - `loading`, `error`: Estados de UI

### Uso de Redux en Componentes

```javascript
import { useSelector, useDispatch } from 'react-redux';
import { iniciarPostulacion } from '../store/slices/postulacionSlice';

function MiComponente() {
  const dispatch = useDispatch();
  const { applicationId, loading } = useSelector((state) => state.postulacion);

  const handleSubmit = async (datos) => {
    const result = await dispatch(iniciarPostulacion(datos));
    if (result.type === 'postulacion/iniciar/fulfilled') {
      // Acción exitosa
    }
  };
}
```

## 🎨 White-Label

El sistema carga dinámicamente la configuración de la institución desde el backend:

```javascript
// Endpoint: GET /api/v1/institucion/{id}/config
{
  "logoUrl": "https://www.uba.ar/logo.png",
  "colores": {
    "primario": "#003D7A",
    "secundario": "#FFC600"
  },
  "textos": {
    "tituloPrincipal": "Bienvenido a UBA",
    "subtitulo": "Sistema de Admisiones"
  }
}
```

Los colores se aplican mediante CSS Variables:
```css
:root {
  --color-primario: #003D7A;
  --color-secundario: #FFC600;
}
```

## 🔌 Integración con Backend

### ✅ Verificación de Conexión

El frontend incluye un sistema de verificación automática de conexión con el backend:

- **Indicador visual** en la esquina inferior derecha
- **Verificación automática** al cargar la página
- **Botón de reintento** en caso de fallo
- **Alertas claras** si el backend no está disponible

La verificación se realiza automáticamente mediante el componente `BackendStatus` que:
1. Verifica la conexión al endpoint `/institucion/{id}/config`
2. Muestra un mensaje verde si la conexión es exitosa
3. Muestra un mensaje rojo con opción de reintentar si falla

### Endpoints Utilizados

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/institucion/{id}/config` | Configuración white-label |
| `POST` | `/postulacion/inicio` | Iniciar postulación |
| `POST` | `/postulacion` | Completar postulación |
| `GET` | `/postulacion/estado/{documento}` | Consultar estado |
| `GET` | `/postulante/{id}` | Obtener expediente |
| `POST` | `/inscripcion` | Crear inscripción |
| `GET` | `/inscripcion/{id}` | Consultar inscripción |
| `POST` | `/inscripcion/{id}/contrato` | Generar contrato |
| `GET` | `/institucion/{id}/postulaciones` | Listar postulaciones |

### Manejo de Archivos

⚠️ **IMPORTANTE**: Los archivos deben subirse a un storage externo (Cloudinary, S3, etc.) antes de enviar las URLs al backend.

La función `subirArchivo()` en `services/api.js` está preparada para integrarse con Cloudinary:

```javascript
// Descomentar y configurar con tus credenciales:
const CLOUDINARY_URL = 'https://api.cloudinary.com/v1_1/tu_cloud/upload';
const UPLOAD_PRESET = 'tu_preset';
```

## 🔄 Flujo de Postulación

1. Usuario ingresa documento y email → **applicationId**
2. Completa formulario y sube documentos
3. Backend procesa y cambia estado a "en_revision"
4. Admin revisa y acepta/rechaza
5. Si aceptado → Usuario puede inscribirse
6. Sistema genera contrato (asíncrono)
7. Usuario descarga contrato

## 📱 Responsive Design

El diseño es completamente responsive gracias a Tailwind CSS:
- Mobile first
- Breakpoints: `sm`, `md`, `lg`, `xl`
- Grid y Flexbox para layouts adaptativos

## 🚨 Manejo de Errores

Todas las llamadas a la API están envueltas en `fetchSeguro()` que:
- Maneja errores HTTP
- Retorna `null` en 404
- Lanza excepciones con mensajes descriptivos
- Muestra alertas al usuario cuando es necesario

## 🔐 Seguridad

- No hay tokens de autenticación implementados (agregar según necesidad)
- CORS debe estar configurado en el backend
- Las URLs de storage deben usar HTTPS
- Validación de campos en frontend y backend

## 📈 Performance

- Lazy loading de rutas (opcional para implementar)
- Optimización de imágenes
- Caché de configuración white-label
- Polling eficiente para contratos

## 🧪 Testing (Próximamente)

```bash
npm test
```

## 🚀 Deploy

### Build de Producción

```bash
npm run build
```

El build se generará en la carpeta `build/`.

### Variables de Entorno en Producción

Asegúrate de configurar:
```env
REACT_APP_API_URL=https://api.eduscale.com/api/v1
REACT_APP_INSTITUCION_ID=inst-001
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crea un Pull Request

## 📝 Notas Adicionales

- El sistema está diseñado para escalar hasta 1M de inscripciones simultáneas
- La generación de contratos es asíncrona y puede tomar varios segundos
- Los archivos adjuntos deben ser menores a 10MB (configurable en backend)
- Soporta múltiples instituciones con branding independiente

## 📞 Soporte

Para dudas técnicas sobre el backend, consulta con el equipo de desarrollo.

**Base URL Local**: http://localhost:8080/api/v1

---

Desarrollado para EduScale Platform 🎓
