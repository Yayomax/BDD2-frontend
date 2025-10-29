import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { crearInscripcion, generarContrato, consultarInscripcion, limpiarMensaje } from '../store/slices/inscripcionSlice';

export default function Inscripcion() {
  const dispatch = useDispatch();
  const { enrollmentId, contratoUrl, generandoContrato, loading, mensaje } = useSelector((state) => state.inscripcion);
  const [paso, setPaso] = useState(1);

  const [datosInscripcion, setDatosInscripcion] = useState({
    postulanteId: '',
    fechaInicio: '',
    duracion: ''
  });

  useEffect(() => {
    return () => {
      dispatch(limpiarMensaje());
    };
  }, [dispatch]);

  useEffect(() => {
    if (contratoUrl && generandoContrato === false) {
      setPaso(3);
    }
  }, [contratoUrl, generandoContrato]);

  async function handleCrearInscripcion(e) {
    e.preventDefault();
    dispatch(limpiarMensaje());

    const result = await dispatch(crearInscripcion({
      postulanteId: datosInscripcion.postulanteId,
      datosContrato: {
        fechaInicio: datosInscripcion.fechaInicio,
        duracion: datosInscripcion.duracion
      }
    }));

    if (result.type === 'inscripcion/crear/fulfilled') {
      setPaso(2);
    }
  }

  async function handleGenerarContrato() {
    dispatch(limpiarMensaje());
    const result = await dispatch(generarContrato(enrollmentId));
    
    if (result.type === 'inscripcion/generarContrato/fulfilled') {
      // Polling para esperar el contrato
      esperarContrato(enrollmentId);
    }
  }

  async function esperarContrato(id) {
    const result = await dispatch(consultarInscripcion(id));
    
    if (result.payload && !result.payload.contratoUrl) {
      // Reintentar en 2 segundos
      setTimeout(() => esperarContrato(id), 2000);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--color-primario)' }}>
        Inscripción
      </h2>

      {/* Indicador de pasos */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className={`flex-1 text-center ${paso >= 1 ? 'text-primary font-semibold' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-2 ${
              paso >= 1 ? 'bg-primary text-white' : 'bg-gray-300'
            }`}>
              1
            </div>
            Crear Inscripción
          </div>
          <div className={`flex-1 h-1 ${paso >= 2 ? 'bg-primary' : 'bg-gray-300'}`}></div>
          <div className={`flex-1 text-center ${paso >= 2 ? 'text-primary font-semibold' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-2 ${
              paso >= 2 ? 'bg-primary text-white' : 'bg-gray-300'
            }`}>
              2
            </div>
            Generar Contrato
          </div>
          <div className={`flex-1 h-1 ${paso >= 3 ? 'bg-primary' : 'bg-gray-300'}`}></div>
          <div className={`flex-1 text-center ${paso >= 3 ? 'text-primary font-semibold' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-2 ${
              paso >= 3 ? 'bg-primary text-white' : 'bg-gray-300'
            }`}>
              3
            </div>
            Finalizado
          </div>
        </div>
      </div>

      {/* Mensajes */}
      {mensaje && (
        <div className={`mb-6 p-4 rounded-lg ${
          mensaje.tipo === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {mensaje.texto}
        </div>
      )}

      {/* Paso 1: Crear Inscripción */}
      {paso === 1 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Crear Nueva Inscripción</h3>
          <p className="text-gray-600 mb-6">
            Completa los datos para generar tu inscripción y contrato educativo.
          </p>
          
          <form onSubmit={handleCrearInscripcion} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ID de Postulación (Application ID)
              </label>
              <input
                type="text"
                required
                value={datosInscripcion.postulanteId}
                onChange={(e) => setDatosInscripcion({...datosInscripcion, postulanteId: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="app-uuid-1234"
              />
              <p className="text-xs text-gray-500 mt-1">
                Usa el ID que recibiste al completar tu postulación
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fecha de Inicio
              </label>
              <input
                type="date"
                required
                value={datosInscripcion.fechaInicio}
                onChange={(e) => setDatosInscripcion({...datosInscripcion, fechaInicio: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duración del Programa
              </label>
              <input
                type="text"
                required
                value={datosInscripcion.duracion}
                onChange={(e) => setDatosInscripcion({...datosInscripcion, duracion: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Ej: 4 años"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
            >
              {loading ? 'Creando...' : 'Crear Inscripción'}
            </button>
          </form>
        </div>
      )}

      {/* Paso 2: Generar Contrato */}
      {paso === 2 && (
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <h3 className="text-xl font-semibold mb-4">Generar Contrato</h3>
          
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>ID de Inscripción:</strong><br />
              <span className="font-mono">{enrollmentId}</span>
            </p>
          </div>

          <p className="text-gray-600 mb-6">
            Tu inscripción ha sido creada. Ahora puedes generar tu contrato educativo.
          </p>

          <button
            onClick={handleGenerarContrato}
            disabled={generandoContrato}
            className="bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {generandoContrato ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generando Contrato...
              </span>
            ) : (
              'Generar Contrato'
            )}
          </button>
        </div>
      )}

      {/* Paso 3: Contrato Listo */}
      {paso === 3 && (
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-green-500 text-6xl mb-4">✓</div>
          <h3 className="text-2xl font-bold mb-4">¡Contrato Generado!</h3>
          
          <p className="text-gray-600 mb-6">
            Tu contrato educativo ha sido generado exitosamente.
          </p>

          {contratoUrl && (
            <a
              href={contratoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary text-white py-3 px-8 rounded-lg font-semibold hover:opacity-90 mb-4"
            >
              Descargar Contrato
            </a>
          )}

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>ID de Inscripción:</strong><br />
              <span className="font-mono">{enrollmentId}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
