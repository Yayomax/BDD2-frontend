import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  crearInscripcion as apiCrearInscripcion,
  generarContrato as apiGenerarContrato,
  consultarInscripcion as apiConsultarInscripcion
} from '../../services/api';

// Thunks
export const crearInscripcion = createAsyncThunk(
  'inscripcion/crear',
  async (datos, { rejectWithValue }) => {
    try {
      const response = await apiCrearInscripcion(datos);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const generarContrato = createAsyncThunk(
  'inscripcion/generarContrato',
  async (enrollmentId, { rejectWithValue }) => {
    try {
      const response = await apiGenerarContrato(enrollmentId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const consultarInscripcion = createAsyncThunk(
  'inscripcion/consultar',
  async (enrollmentId, { rejectWithValue }) => {
    try {
      const response = await apiConsultarInscripcion(enrollmentId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const inscripcionSlice = createSlice({
  name: 'inscripcion',
  initialState: {
    enrollmentId: null,
    contratoUrl: null,
    generandoContrato: false,
    loading: false,
    error: null,
    mensaje: null
  },
  reducers: {
    limpiarMensaje: (state) => {
      state.mensaje = null;
      state.error = null;
    },
    setGenerandoContrato: (state, action) => {
      state.generandoContrato = action.payload;
    },
    limpiarInscripcion: (state) => {
      state.enrollmentId = null;
      state.contratoUrl = null;
      state.generandoContrato = false;
      state.mensaje = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Crear inscripción
      .addCase(crearInscripcion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(crearInscripcion.fulfilled, (state, action) => {
        state.loading = false;
        state.enrollmentId = action.payload.enrollmentId;
        state.mensaje = { tipo: 'success', texto: `¡Inscripción creada! ID: ${action.payload.enrollmentId}` };
      })
      .addCase(crearInscripcion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.mensaje = { tipo: 'error', texto: 'Error al crear inscripción: ' + action.payload };
      })
      
      // Generar contrato
      .addCase(generarContrato.pending, (state) => {
        state.generandoContrato = true;
        state.error = null;
      })
      .addCase(generarContrato.fulfilled, (state) => {
        state.mensaje = { tipo: 'success', texto: 'Generando contrato... Esto puede tomar unos segundos.' };
      })
      .addCase(generarContrato.rejected, (state, action) => {
        state.generandoContrato = false;
        state.error = action.payload;
        state.mensaje = { tipo: 'error', texto: 'Error al generar contrato: ' + action.payload };
      })
      
      // Consultar inscripción
      .addCase(consultarInscripcion.pending, (state) => {
        state.loading = true;
      })
      .addCase(consultarInscripcion.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.contratoUrl) {
          state.contratoUrl = action.payload.contratoUrl;
          state.generandoContrato = false;
          state.mensaje = { tipo: 'success', texto: '¡Contrato generado exitosamente!' };
        }
      })
      .addCase(consultarInscripcion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { limpiarMensaje, setGenerandoContrato, limpiarInscripcion } = inscripcionSlice.actions;
export default inscripcionSlice.reducer;
