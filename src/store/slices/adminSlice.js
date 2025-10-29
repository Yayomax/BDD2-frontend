import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { listarPostulaciones as apiListarPostulaciones } from '../../services/api';

// Thunk
export const listarPostulaciones = createAsyncThunk(
  'admin/listarPostulaciones',
  async (estado, { rejectWithValue }) => {
    try {
      const response = await apiListarPostulaciones(estado);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    postulaciones: [],
    filtroEstado: '',
    loading: false,
    error: null
  },
  reducers: {
    setFiltroEstado: (state, action) => {
      state.filtroEstado = action.payload;
    },
    limpiarError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(listarPostulaciones.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(listarPostulaciones.fulfilled, (state, action) => {
        state.loading = false;
        state.postulaciones = action.payload?.postulaciones || [];
      })
      .addCase(listarPostulaciones.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setFiltroEstado, limpiarError } = adminSlice.actions;
export default adminSlice.reducer;
