import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { cargarConfiguracion } from '../store/slices/institucionSlice';
import BackendStatus from './BackendStatus';

export default function Layout({ children }) {
  const dispatch = useDispatch();
  const { config, loading } = useSelector((state) => state.institucion);
  const location = useLocation();

  useEffect(() => {
    if (!config) {
      dispatch(cargarConfiguracion());
    }
  }, [dispatch, config]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center space-x-3">
              {config?.logoUrl && (
                <img 
                  src={config.logoUrl} 
                  alt="Logo" 
                  className="h-12 w-auto"
                />
              )}
              <h1 className="text-2xl font-bold" style={{ color: 'var(--color-primario)' }}>
                {config?.textos?.tituloPrincipal || 'EduScale'}
              </h1>
            </Link>
            
            <nav className="flex space-x-4">
              <Link 
                to="/" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/') 
                    ? 'bg-primary text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                Inicio
              </Link>
              <Link 
                to="/postulacion" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/postulacion') 
                    ? 'bg-primary text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                Postularme
              </Link>
              <Link 
                to="/estado" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/estado') 
                    ? 'bg-primary text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                Consultar Estado
              </Link>
              <Link 
                to="/inscripcion" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/inscripcion') 
                    ? 'bg-primary text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                Inscripción
              </Link>
              <Link 
                to="/admin" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/admin') 
                    ? 'bg-primary text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                Admin
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2025 {config?.textos?.tituloPrincipal || 'EduScale'}. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* Estado de conexión con el backend */}
      <BackendStatus />
    </div>
  );
}
