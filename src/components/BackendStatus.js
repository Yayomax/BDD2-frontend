import React, { useEffect, useState } from 'react';
import { verificarConexionBackend } from '../services/apiConfig';

export default function BackendStatus() {
  const [status, setStatus] = useState({ checking: true, connected: false, error: null });

  useEffect(() => {
    checkConnection();
  }, []);

  async function checkConnection() {
    const result = await verificarConexionBackend();
    setStatus({
      checking: false,
      connected: result.success,
      error: result.error || null
    });
  }

  if (status.checking) {
    return null; // No mostrar nada mientras verifica
  }

  if (!status.connected) {
    return (
      <div className="fixed bottom-4 right-4 bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg max-w-md">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium">
              No se pudo conectar al backend
            </p>
            <p className="text-xs mt-1 opacity-90">
              Asegúrate de que el servidor esté corriendo en http://localhost:8080
            </p>
            {status.error && (
              <p className="text-xs mt-1 opacity-75">
                Error: {status.error}
              </p>
            )}
            <button
              onClick={checkConnection}
              className="mt-2 text-xs underline hover:no-underline"
            >
              Reintentar conexión
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in">
      <div className="flex items-center">
        <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        <span className="text-sm font-medium">Conectado al backend</span>
      </div>
    </div>
  );
}
