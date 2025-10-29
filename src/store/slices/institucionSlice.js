import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { obtenerConfigInstitucion } from '../../services/api';

// Thunk para cargar configuración
export const cargarConfiguracion = createAsyncThunk(
  'institucion/cargarConfiguracion',
  async (institucionId, { rejectWithValue }) => {
    try {
      const data = await obtenerConfigInstitucion(institucionId);
      
      // Aplicar theming dinámico
      if (data?.colores) {
        document.documentElement.style.setProperty('--color-primario', data.colores.primario);
        document.documentElement.style.setProperty('--color-secundario', data.colores.secundario);
      }
      
      // Cambiar título
      if (data?.textos?.tituloPrincipal) {
        document.title = data.textos.tituloPrincipal;
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const institucionSlice = createSlice({
  name: 'institucion',
  initialState: {
    config: null,
    loading: false,
    error: null
  },
  reducers: {
    limpiarError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarConfiguracion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(cargarConfiguracion.fulfilled, (state, action) => {
        state.loading = false;
        state.config = action.payload;
      })
      .addCase(cargarConfiguracion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { limpiarError } = institucionSlice.actions;
export default institucionSlice.reducer;
