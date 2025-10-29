import React, { createContext, useState, useEffect, useContext } from 'react';
import { obtenerConfigInstitucion } from '../services/api';

const InstitucionContext = createContext();

export function useInstitucion() {
  return useContext(InstitucionContext);
}

export function InstitucionProvider({ children }) {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarConfiguracion();
  }, []);

  async function cargarConfiguracion() {
    try {
      const data = await obtenerConfigInstitucion();
      setConfig(data);
      
      // Aplicar theming dinámico
      if (data?.colores) {
        document.documentElement.style.setProperty('--color-primario', data.colores.primario);
        document.documentElement.style.setProperty('--color-secundario', data.colores.secundario);
      }
      
      // Cambiar título
      if (data?.textos?.tituloPrincipal) {
        document.title = data.textos.tituloPrincipal;
      }
      
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <InstitucionContext.Provider value={{ config, loading, error }}>
      {children}
    </InstitucionContext.Provider>
  );
}
