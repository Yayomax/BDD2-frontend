import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  iniciarPostulacion as apiIniciarPostulacion,
  completarPostulacion as apiCompletarPostulacion,
  consultarEstado as apiConsultarEstado,
  obtenerExpediente as apiObtenerExpediente
} from '../../services/api';

// Thunks
export const iniciarPostulacion = createAsyncThunk(
  'postulacion/iniciar',
  async (datos, { rejectWithValue }) => {
    try {
      const response = await apiIniciarPostulacion(datos);
      localStorage.setItem('applicationId', response.applicationId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const completarPostulacion = createAsyncThunk(
  'postulacion/completar',
  async (datos, { rejectWithValue }) => {
    try {
      const response = await apiCompletarPostulacion(datos);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const consultarEstado = createAsyncThunk(
  'postulacion/consultarEstado',
  async (documento, { rejectWithValue }) => {
    try {
      const response = await apiConsultarEstado(documento);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const obtenerExpediente = createAsyncThunk(
  'postulacion/obtenerExpediente',
  async (applicationId, { rejectWithValue }) => {
    try {
      const response = await apiObtenerExpediente(applicationId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const postulacionSlice = createSlice({
  name: 'postulacion',
  initialState: {
    applicationId: localStorage.getItem('applicationId') || null,
    estado: null,
    expediente: null,
    loading: false,
    error: null,
    mensaje: null
  },
  reducers: {
    limpiarMensaje: (state) => {
      state.mensaje = null;
      state.error = null;
    },
    setApplicationId: (state, action) => {
      state.applicationId = action.payload;
      localStorage.setItem('applicationId', action.payload);
    },
    limpiarPostulacion: (state) => {
      state.applicationId = null;
      state.estado = null;
      state.expediente = null;
      state.mensaje = null;
      state.error = null;
      localStorage.removeItem('applicationId');
    }
  },
  extraReducers: (builder) => {
    builder
      // Iniciar postulación
      .addCase(iniciarPostulacion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(iniciarPostulacion.fulfilled, (state, action) => {
        state.loading = false;
        state.applicationId = action.payload.applicationId;
        state.mensaje = { tipo: 'success', texto: `¡Postulación iniciada! ID: ${action.payload.applicationId}` };
      })
      .addCase(iniciarPostulacion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.mensaje = { tipo: 'error', texto: 'Error al iniciar postulación: ' + action.payload };
      })
      
      // Completar postulación
      .addCase(completarPostulacion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(completarPostulacion.fulfilled, (state, action) => {
        state.loading = false;
        state.mensaje = { tipo: 'success', texto: '¡Postulación completada exitosamente!' };
      })
      .addCase(completarPostulacion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.mensaje = { tipo: 'error', texto: 'Error al completar postulación: ' + action.payload };
      })
      
      // Consultar estado
      .addCase(consultarEstado.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.estado = null;
      })
      .addCase(consultarEstado.fulfilled, (state, action) => {
        state.loading = false;
        state.estado = action.payload;
      })
      .addCase(consultarEstado.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Obtener expediente
      .addCase(obtenerExpediente.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(obtenerExpediente.fulfilled, (state, action) => {
        state.loading = false;
        state.expediente = action.payload;
      })
      .addCase(obtenerExpediente.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { limpiarMensaje, setApplicationId, limpiarPostulacion } = postulacionSlice.actions;
export default postulacionSlice.reducer;
