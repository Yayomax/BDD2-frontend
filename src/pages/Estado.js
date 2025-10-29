import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { consultarEstado, obtenerExpediente } from '../store/slices/postulacionSlice';

export default function Estado() {
  const dispatch = useDispatch();
  const { estado, expediente, loading, error } = useSelector((state) => state.postulacion);
  const [documento, setDocumento] = useState('');

  async function handleConsultar(e) {
    e.preventDefault();
    const result = await dispatch(consultarEstado(documento));
    if (result.type === 'postulacion/consultarEstado/rejected') {
      // Error ya manejado en el slice
    }
  }

  async function handleVerExpediente() {
    if (!estado?.applicationId) return;
    dispatch(obtenerExpediente(estado.applicationId));
  }

  const getEstadoBadge = (status) => {
    const estados = {
      'postulando': { color: 'bg-yellow-100 text-yellow-800', texto: 'En Postulación' },
      'en_revision': { color: 'bg-blue-100 text-blue-800', texto: 'En Revisión' },
      'aceptado': { color: 'bg-green-100 text-green-800', texto: 'Aceptado' },
      'rechazado': { color: 'bg-red-100 text-red-800', texto: 'Rechazado' }
    };
    
    const estadoInfo = estados[status] || { color: 'bg-gray-100 text-gray-800', texto: status };
    return (
      <span className={`px-4 py-2 rounded-full font-semibold ${estadoInfo.color}`}>
        {estadoInfo.texto}
      </span>
    );
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--color-primario)' }}>
        Consultar Estado de Postulación
      </h2>

      {/* Formulario de Consulta */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <form onSubmit={handleConsultar} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Número de Documento
            </label>
            <input
              type="text"
              required
              value={documento}
              onChange={(e) => setDocumento(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="12345678"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {loading ? 'Consultando...' : 'Consultar Estado'}
          </button>
        </form>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-100 text-red-800 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Resultado del Estado */}
      {estado && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Estado de tu Postulación</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Documento:</span>
              <span className="font-semibold">{estado.documento}</span>
            </div>
            
            {estado.applicationId && (
              <div className="flex justify-between items-center">
                <span className="text-gray-700">ID de Postulación:</span>
                <span className="font-mono text-sm">{estado.applicationId}</span>
              </div>
            )}
            
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Estado:</span>
              {getEstadoBadge(estado.status)}
            </div>

            {estado.status === 'aceptado' && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <p className="text-green-800 font-semibold">
                  ¡Felicitaciones! Tu postulación ha sido aceptada.
                </p>
                <p className="text-green-700 text-sm mt-2">
                  Puedes proceder a inscribirte en la sección de Inscripción.
                </p>
              </div>
            )}

            {estado.status === 'en_revision' && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-blue-800">
                  Tu postulación está siendo revisada. Te notificaremos por email cuando haya novedades.
                </p>
              </div>
            )}

            {estado.status === 'rechazado' && (
              <div className="mt-4 p-4 bg-red-50 rounded-lg">
                <p className="text-red-800">
                  Lamentablemente tu postulación no fue aceptada en esta oportunidad.
                </p>
              </div>
            )}
          </div>

          {estado.applicationId && (
            <button
              onClick={handleVerExpediente}
              disabled={loading}
              className="mt-6 w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-semibold hover:bg-gray-300 disabled:opacity-50"
            >
              Ver Expediente Completo
            </button>
          )}
        </div>
      )}

      {/* Expediente Completo */}
      {expediente && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Expediente Completo</h3>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Datos del Postulante</h4>
              <div className="bg-gray-50 p-4 rounded space-y-2">
                <p><strong>Nombre:</strong> {expediente.postulante?.nombre} {expediente.postulante?.apellido}</p>
                <p><strong>Documento:</strong> {expediente.postulante?.documento}</p>
              </div>
            </div>

            {expediente.respuestas && (
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Respuestas</h4>
                <div className="bg-gray-50 p-4 rounded space-y-2">
                  {Object.entries(expediente.respuestas).map(([key, value]) => (
                    <p key={key}>
                      <strong className="capitalize">{key}:</strong> {value}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {expediente.adjuntos && expediente.adjuntos.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Documentos Adjuntos</h4>
                <div className="space-y-2">
                  {expediente.adjuntos.map((adjunto, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                      <span className="text-sm">{adjunto.nombre}</span>
                      <a 
                        href={adjunto.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline text-sm"
                      >
                        Ver documento →
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
