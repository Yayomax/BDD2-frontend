import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { iniciarPostulacion, completarPostulacion, limpiarMensaje } from '../store/slices/postulacionSlice';
import { subirArchivo } from '../services/api';

export default function Postulacion() {
  const dispatch = useDispatch();
  const { applicationId, loading, mensaje } = useSelector((state) => state.postulacion);
  const [paso, setPaso] = useState(1);

  // Datos del formulario
  const [datosIniciales, setDatosIniciales] = useState({
    documento: '',
    email: ''
  });

  const [datosCompletos, setDatosCompletos] = useState({
    nombre: '',
    apellido: '',
    carrera: '',
    promedio: ''
  });

  const [archivo, setArchivo] = useState(null);

  useEffect(() => {
    return () => {
      dispatch(limpiarMensaje());
    };
  }, [dispatch]);

  // Paso 1: Iniciar Postulación
  async function handleIniciarPostulacion(e) {
    e.preventDefault();
    dispatch(limpiarMensaje());

    const result = await dispatch(iniciarPostulacion(datosIniciales));
    if (result.type === 'postulacion/iniciar/fulfilled') {
      setPaso(2);
    }
  }

  // Paso 2: Completar Postulación
  async function handleCompletarPostulacion(e) {
    e.preventDefault();
    dispatch(limpiarMensaje());

    let adjuntos = [];
    
    // Subir archivo si existe
    if (archivo) {
      const url = await subirArchivo(archivo);
      adjuntos.push({
        nombre: archivo.name,
        url: url
      });
    }

    const datos = {
      applicationId: applicationId || localStorage.getItem('applicationId'),
      postulante: {
        nombre: datosCompletos.nombre,
        apellido: datosCompletos.apellido,
        documento: datosIniciales.documento
      },
      respuestas: {
        carrera: datosCompletos.carrera,
        promedio: datosCompletos.promedio
      },
      adjuntos: adjuntos
    };

    const result = await dispatch(completarPostulacion(datos));
    if (result.type === 'postulacion/completar/fulfilled') {
      setPaso(3);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--color-primario)' }}>
        Nueva Postulación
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
            Iniciar
          </div>
          <div className={`flex-1 h-1 ${paso >= 2 ? 'bg-primary' : 'bg-gray-300'}`}></div>
          <div className={`flex-1 text-center ${paso >= 2 ? 'text-primary font-semibold' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-2 ${
              paso >= 2 ? 'bg-primary text-white' : 'bg-gray-300'
            }`}>
              2
            </div>
            Completar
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

      {/* Paso 1: Formulario Inicial */}
      {paso === 1 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Paso 1: Datos Iniciales</h3>
          <form onSubmit={handleIniciarPostulacion} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número de Documento
              </label>
              <input
                type="text"
                required
                value={datosIniciales.documento}
                onChange={(e) => setDatosIniciales({...datosIniciales, documento: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="12345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={datosIniciales.email}
                onChange={(e) => setDatosIniciales({...datosIniciales, email: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="tu@email.com"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
            >
              {loading ? 'Procesando...' : 'Iniciar Postulación'}
            </button>
          </form>
        </div>
      )}

      {/* Paso 2: Formulario Completo */}
      {paso === 2 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Paso 2: Completar Datos</h3>
          <div className="mb-4 p-3 bg-blue-50 rounded">
            <p className="text-sm text-gray-700">
              <strong>Tu ID de Postulación:</strong> {applicationId}
            </p>
          </div>
          <form onSubmit={handleCompletarPostulacion} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre
                </label>
                <input
                  type="text"
                  required
                  value={datosCompletos.nombre}
                  onChange={(e) => setDatosCompletos({...datosCompletos, nombre: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Apellido
                </label>
                <input
                  type="text"
                  required
                  value={datosCompletos.apellido}
                  onChange={(e) => setDatosCompletos({...datosCompletos, apellido: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Carrera de Interés
              </label>
              <input
                type="text"
                required
                value={datosCompletos.carrera}
                onChange={(e) => setDatosCompletos({...datosCompletos, carrera: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Ej: Ingeniería en Sistemas"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Promedio Académico
              </label>
              <input
                type="text"
                required
                value={datosCompletos.promedio}
                onChange={(e) => setDatosCompletos({...datosCompletos, promedio: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Ej: 8.5"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Certificado (opcional)
              </label>
              <input
                type="file"
                onChange={(e) => setArchivo(e.target.files[0])}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              />
              <p className="text-xs text-gray-500 mt-1">
                Formatos aceptados: PDF, DOC, DOCX, JPG, PNG
              </p>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
            >
              {loading ? 'Procesando...' : 'Completar Postulación'}
            </button>
          </form>
        </div>
      )}

      {/* Paso 3: Confirmación */}
      {paso === 3 && (
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-green-500 text-6xl mb-4">✓</div>
          <h3 className="text-2xl font-bold mb-4">¡Postulación Completada!</h3>
          <p className="text-gray-600 mb-6">
            Tu postulación ha sido enviada exitosamente. Recibirás un email de confirmación.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-700">
              <strong>Tu ID de Postulación:</strong><br />
              <span className="font-mono text-lg">{applicationId}</span>
            </p>
          </div>
          <p className="text-sm text-gray-600">
            Puedes consultar el estado de tu postulación en cualquier momento usando tu número de documento.
          </p>
        </div>
      )}
    </div>
  );
}
