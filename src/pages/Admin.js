import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { listarPostulaciones, setFiltroEstado } from '../store/slices/adminSlice';

export default function Admin() {
  const dispatch = useDispatch();
  const { postulaciones, filtroEstado, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(listarPostulaciones(filtroEstado || null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroEstado]);

  function cargarPostulaciones() {
    dispatch(listarPostulaciones(filtroEstado || null));
  }

  function handleFiltroChange(e) {
    dispatch(setFiltroEstado(e.target.value));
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
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${estadoInfo.color}`}>
        {estadoInfo.texto}
      </span>
    );
  };

  const estadisticas = {
    total: postulaciones.length,
    postulando: postulaciones.filter(p => p.status === 'postulando').length,
    en_revision: postulaciones.filter(p => p.status === 'en_revision').length,
    aceptado: postulaciones.filter(p => p.status === 'aceptado').length,
    rechazado: postulaciones.filter(p => p.status === 'rechazado').length
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--color-primario)' }}>
        Panel de Administración
      </h2>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-gray-800">{estadisticas.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>
        <div className="bg-yellow-50 rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-yellow-800">{estadisticas.postulando}</div>
          <div className="text-sm text-yellow-700">Postulando</div>
        </div>
        <div className="bg-blue-50 rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-blue-800">{estadisticas.en_revision}</div>
          <div className="text-sm text-blue-700">En Revisión</div>
        </div>
        <div className="bg-green-50 rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-green-800">{estadisticas.aceptado}</div>
          <div className="text-sm text-green-700">Aceptados</div>
        </div>
        <div className="bg-red-50 rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-red-800">{estadisticas.rechazado}</div>
          <div className="text-sm text-red-700">Rechazados</div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">
            Filtrar por estado:
          </label>
          <select
            value={filtroEstado}
            onChange={handleFiltroChange}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">Todos</option>
            <option value="postulando">Postulando</option>
            <option value="en_revision">En Revisión</option>
            <option value="aceptado">Aceptado</option>
            <option value="rechazado">Rechazado</option>
          </select>
          <button
            onClick={cargarPostulaciones}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90"
          >
            Actualizar
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-100 text-red-800 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando postulaciones...</p>
        </div>
      )}

      {/* Lista de Postulaciones */}
      {!loading && postulaciones.length === 0 && (
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <p className="text-gray-600">No hay postulaciones para mostrar</p>
        </div>
      )}

      {!loading && postulaciones.length > 0 && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Postulante
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Documento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Carrera
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Promedio
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {postulaciones.map((postulacion, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {postulacion.postulante?.nombre} {postulacion.postulante?.apellido}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {postulacion.postulante?.documento}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {postulacion.respuestas?.carrera || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {postulacion.respuestas?.promedio || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getEstadoBadge(postulacion.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-xs font-mono text-gray-500">
                      {postulacion.id?.substring(0, 8)}...
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
