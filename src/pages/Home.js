import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Home() {
  const { config } = useSelector((state) => state.institucion);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-primario)' }}>
          {config?.textos?.tituloPrincipal || 'Bienvenido a EduScale'}
        </h2>
        <p className="text-xl text-gray-600 mb-6">
          {config?.textos?.subtitulo || 'Sistema de Admisiones e Inscripciones'}
        </p>
        <Link 
          to="/postulacion" 
          className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:opacity-90 transition"
        >
          Iniciar Postulación
        </Link>
      </div>

      {/* Pasos del Proceso */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-primario)' }}>
            1
          </div>
          <h3 className="text-xl font-semibold mb-2">Postulación</h3>
          <p className="text-gray-600">
            Completa tu postulación con tus datos personales y académicos. Adjunta la documentación requerida.
          </p>
          <Link to="/postulacion" className="text-primary hover:underline mt-4 inline-block">
            Postularme →
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-primario)' }}>
            2
          </div>
          <h3 className="text-xl font-semibold mb-2">Revisión</h3>
          <p className="text-gray-600">
            Nuestro equipo revisará tu postulación. Consulta el estado con tu número de documento.
          </p>
          <Link to="/estado" className="text-primary hover:underline mt-4 inline-block">
            Ver Estado →
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-primario)' }}>
            3
          </div>
          <h3 className="text-xl font-semibold mb-2">Inscripción</h3>
          <p className="text-gray-600">
            Si fuiste aceptado, completa tu inscripción y descarga tu contrato educativo.
          </p>
          <Link to="/inscripcion" className="text-primary hover:underline mt-4 inline-block">
            Inscribirme →
          </Link>
        </div>
      </div>

      {/* Información Adicional */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-2">Información Importante</h3>
        <ul className="space-y-2 text-gray-700">
          <li>✓ Guarda tu <strong>ID de Postulación</strong> en un lugar seguro</li>
          <li>✓ Puedes consultar el estado de tu postulación en cualquier momento</li>
          <li>✓ El proceso de revisión puede tomar hasta 5 días hábiles</li>
          <li>✓ Recibirás notificaciones por email sobre el estado de tu postulación</li>
        </ul>
      </div>
    </div>
  );
}
