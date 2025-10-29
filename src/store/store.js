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

export default store;
