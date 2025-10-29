# 📘 Guía de Redux Toolkit - EduScale Frontend

Esta guía explica cómo usar Redux Toolkit en el frontend de EduScale.

## 🎯 Arquitectura Redux

El estado global está dividido en 4 slices principales:

### 1. institucionSlice
**Responsabilidad**: Gestionar la configuración white-label de la institución

**Estado**:
```javascript
{
  config: {
    logoUrl: string,
    colores: { primario: string, secundario: string },
    textos: { tituloPrincipal: string, subtitulo: string }
  },
  loading: boolean,
  error: string | null
}
```

**Thunks**:
- `cargarConfiguracion(institucionId)` - Carga la configuración desde el backend

**Ejemplo de uso**:
```javascript
import { useSelector, useDispatch } from 'react-redux';
import { cargarConfiguracion } from '../store/slices/institucionSlice';

function MiComponente() {
  const dispatch = useDispatch();
  const { config, loading } = useSelector((state) => state.institucion);

  useEffect(() => {
    if (!config) {
      dispatch(cargarConfiguracion());
    }
  }, [dispatch, config]);

  return (
    <div>
      <img src={config?.logoUrl} alt="Logo" />
      <h1>{config?.textos?.tituloPrincipal}</h1>
    </div>
  );
}
```

---

### 2. postulacionSlice
**Responsabilidad**: Gestionar postulaciones del usuario

**Estado**:
```javascript
{
  applicationId: string | null,
  estado: {
    documento: string,
    status: 'postulando' | 'en_revision' | 'aceptado' | 'rechazado',
    applicationId: string
  } | null,
  expediente: object | null,
  loading: boolean,
  error: string | null,
  mensaje: { tipo: 'success' | 'error', texto: string } | null
}
```

**Thunks**:
- `iniciarPostulacion(datos)` - Inicia una nueva postulación
- `completarPostulacion(datos)` - Completa la postulación con datos y archivos
- `consultarEstado(documento)` - Consulta el estado por número de documento
- `obtenerExpediente(applicationId)` - Obtiene el expediente completo

**Ejemplo de uso**:
```javascript
import { useSelector, useDispatch } from 'react-redux';
import { iniciarPostulacion, limpiarMensaje } from '../store/slices/postulacionSlice';

function FormularioPostulacion() {
  const dispatch = useDispatch();
  const { applicationId, loading, mensaje } = useSelector((state) => state.postulacion);

  async function handleSubmit(datos) {
    dispatch(limpiarMensaje());
    const result = await dispatch(iniciarPostulacion(datos));
    
    if (result.type === 'postulacion/iniciar/fulfilled') {
      console.log('Postulación iniciada:', result.payload.applicationId);
    }
  }

  return (
    <div>
      {mensaje && (
        <div className={mensaje.tipo === 'success' ? 'alert-success' : 'alert-error'}>
          {mensaje.texto}
        </div>
      )}
      {/* Formulario aquí */}
    </div>
  );
}
```

---

### 3. inscripcionSlice
**Responsabilidad**: Gestionar inscripciones y contratos

**Estado**:
```javascript
{
  enrollmentId: string | null,
  contratoUrl: string | null,
  generandoContrato: boolean,
  loading: boolean,
  error: string | null,
  mensaje: { tipo: 'success' | 'error', texto: string } | null
}
```

**Thunks**:
- `crearInscripcion(datos)` - Crea una nueva inscripción
- `generarContrato(enrollmentId)` - Inicia la generación del contrato
- `consultarInscripcion(enrollmentId)` - Consulta el estado de la inscripción

**Ejemplo de uso**:
```javascript
import { useSelector, useDispatch } from 'react-redux';
import { crearInscripcion, generarContrato, consultarInscripcion } from '../store/slices/inscripcionSlice';

function Inscripcion() {
  const dispatch = useDispatch();
  const { enrollmentId, contratoUrl, generandoContrato } = useSelector((state) => state.inscripcion);

  async function handleCrearInscripcion(datos) {
    const result = await dispatch(crearInscripcion(datos));
    if (result.type === 'inscripcion/crear/fulfilled') {
      console.log('Inscripción creada:', result.payload.enrollmentId);
    }
  }

  async function handleGenerarContrato() {
    await dispatch(generarContrato(enrollmentId));
    // Polling para esperar el contrato
    esperarContrato(enrollmentId);
  }

  async function esperarContrato(id) {
    const result = await dispatch(consultarInscripcion(id));
    if (result.payload && !result.payload.contratoUrl) {
      setTimeout(() => esperarContrato(id), 2000);
    }
  }

  return (
    <div>
      {contratoUrl && (
        <a href={contratoUrl} target="_blank" rel="noopener noreferrer">
          Descargar Contrato
        </a>
      )}
    </div>
  );
}
```

---

### 4. adminSlice
**Responsabilidad**: Gestionar el panel administrativo

**Estado**:
```javascript
{
  postulaciones: array,
  filtroEstado: string,
  loading: boolean,
  error: string | null
}
```

**Thunks**:
- `listarPostulaciones(estado)` - Lista postulaciones con filtro opcional

**Acciones**:
- `setFiltroEstado(estado)` - Cambia el filtro de estado

**Ejemplo de uso**:
```javascript
import { useSelector, useDispatch } from 'react-redux';
import { listarPostulaciones, setFiltroEstado } from '../store/slices/adminSlice';

function PanelAdmin() {
  const dispatch = useDispatch();
  const { postulaciones, filtroEstado, loading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(listarPostulaciones(filtroEstado || null));
  }, [filtroEstado, dispatch]);

  function handleFiltroChange(e) {
    dispatch(setFiltroEstado(e.target.value));
  }

  return (
    <div>
      <select value={filtroEstado} onChange={handleFiltroChange}>
        <option value="">Todos</option>
        <option value="aceptado">Aceptados</option>
      </select>
      
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <table>
          {postulaciones.map(p => (
            <tr key={p.id}>
              <td>{p.postulante.nombre}</td>
              <td>{p.status}</td>
            </tr>
          ))}
        </table>
      )}
    </div>
  );
}
```

---

## 🔧 Buenas Prácticas

### 1. Limpiar mensajes al desmontar componentes
```javascript
useEffect(() => {
  return () => {
    dispatch(limpiarMensaje());
  };
}, [dispatch]);
```

### 2. Verificar el tipo de resultado de thunks
```javascript
const result = await dispatch(iniciarPostulacion(datos));

if (result.type === 'postulacion/iniciar/fulfilled') {
  // Éxito
  console.log(result.payload);
} else if (result.type === 'postulacion/iniciar/rejected') {
  // Error
  console.error(result.payload);
}
```

### 3. Usar selectores para acceder al estado
```javascript
// ✅ Bueno
const { loading, error } = useSelector((state) => state.postulacion);

// ❌ Evitar
const loading = useSelector((state) => state.postulacion.loading);
const error = useSelector((state) => state.postulacion.error);
```

### 4. No mutar el estado
Redux Toolkit usa Immer, así que puedes "mutar" en reducers:
```javascript
// ✅ Permitido en Redux Toolkit
state.loading = true;
state.config = action.payload;

// ❌ NO hacer fuera de reducers
config.logoUrl = 'nueva-url'; // Esto NO actualizará Redux
```

---

## 🔌 Integración con API

Todos los thunks usan los servicios de `src/services/api.js`:

```javascript
// En el slice
export const iniciarPostulacion = createAsyncThunk(
  'postulacion/iniciar',
  async (datos, { rejectWithValue }) => {
    try {
      const response = await apiIniciarPostulacion(datos);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
```

---

## 📦 Store Configuration

El store está configurado en `src/store/store.js`:

```javascript
import { configureStore } from '@reduxjs/toolkit';
import institucionReducer from './slices/institucionSlice';
import postulacionReducer from './slices/postulacionSlice';
import inscripcionReducer from './slices/inscripcionSlice';
import adminReducer from './slices/adminSlice';

export const store = configureStore({
  reducer: {
    institucion: institucionReducer,
    postulacion: postulacionReducer,
    inscripcion: inscripcionReducer,
    admin: adminReducer
  }
});
```

---

## 🐛 Debugging

### Redux DevTools
Redux Toolkit incluye automáticamente Redux DevTools. Abre las DevTools del navegador y ve a la pestaña "Redux".

### Logging de acciones
```javascript
const result = await dispatch(iniciarPostulacion(datos));
console.log('Action type:', result.type);
console.log('Payload:', result.payload);
```

### Ver estado actual
```javascript
import { store } from './store/store';
console.log('Estado actual:', store.getState());
```

---

## 📚 Recursos

- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [React Redux Hooks](https://react-redux.js.org/api/hooks)
- [createAsyncThunk](https://redux-toolkit.js.org/api/createAsyncThunk)

---

## ✅ Checklist de Migración

Si estás migrando un componente a Redux:

- [ ] Importar `useSelector` y `useDispatch` de `react-redux`
- [ ] Importar los thunks/actions necesarios del slice
- [ ] Reemplazar useState por useSelector
- [ ] Reemplazar llamadas directas a API por dispatch(thunk())
- [ ] Verificar tipos de resultado de thunks
- [ ] Limpiar mensajes/errores al desmontar
- [ ] Probar todas las funcionalidades

---

**Última actualización**: Octubre 2025
