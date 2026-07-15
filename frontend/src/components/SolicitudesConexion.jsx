import { useEffect, useState } from 'react';
import { Check, RefreshCcw, UsersRound, X } from 'lucide-react';
import { api } from '../services/api';

function SolicitudesConexion({ usuarioId }) {
  const [pendientes, setPendientes] = useState([]);
  const [conexiones, setConexiones] = useState([]);
  const [estado, setEstado] = useState('');

  const cargar = async () => {
    setEstado('');

    try {
      const [solicitudes, aceptadas] = await Promise.all([
        api.listarPendientes(usuarioId),
        api.listarConexiones(usuarioId)
      ]);
      setPendientes(solicitudes);
      setConexiones(aceptadas);
    } catch (error) {
      setEstado(error.message);
    }
  };

  useEffect(() => {
    cargar();
  }, [usuarioId]);

  const responder = async (id, estadoSolicitud) => {
    try {
      await api.actualizarConexion(id, estadoSolicitud);
      setEstado(`Solicitud ${estadoSolicitud}`);
      cargar();
    } catch (error) {
      setEstado(error.message);
    }
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <span className="kicker">Red profesional</span>
          <h2>Solicitudes y contactos</h2>
        </div>
        <button className="icon-button" type="button" onClick={cargar} title="Actualizar">
          <RefreshCcw size={18} />
        </button>
      </div>

      {estado && <p className="status">{estado}</p>}

      <div className="split-layout">
        <div>
          <h3 className="subheading">Pendientes recibidas</h3>
          <div className="list-stack">
            {pendientes.map((solicitud) => (
              <article className="request-row" key={solicitud.id}>
                <div>
                  <strong>{solicitud.nombre}</strong>
                  <span>{solicitud.carrera || 'Sin carrera'}</span>
                </div>
                <div className="button-pair">
                  <button
                    className="success"
                    type="button"
                    onClick={() => responder(solicitud.id, 'aceptada')}
                    title="Aceptar solicitud"
                  >
                    <Check size={18} />
                  </button>
                  <button
                    className="danger"
                    type="button"
                    onClick={() => responder(solicitud.id, 'rechazada')}
                    title="Rechazar solicitud"
                  >
                    <X size={18} />
                  </button>
                </div>
              </article>
            ))}
            {!pendientes.length && <p className="empty">No hay solicitudes pendientes.</p>}
          </div>
        </div>

        <div>
          <h3 className="subheading">Conexiones aceptadas</h3>
          <div className="list-stack">
            {conexiones.map((conexion) => (
              <article className="connection-row" key={conexion.id}>
                <UsersRound size={18} />
                <div>
                  <strong>{conexion.nombre}</strong>
                  <span>{conexion.carrera || 'Sin carrera'}</span>
                </div>
              </article>
            ))}
            {!conexiones.length && <p className="empty">Aun no hay conexiones aceptadas.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SolicitudesConexion;
