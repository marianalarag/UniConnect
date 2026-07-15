import { useEffect, useState } from 'react';
import { Send, Search } from 'lucide-react';
import { api } from '../services/api';

function BuscarPerfiles({ usuarioId }) {
  const [filtros, setFiltros] = useState({ carrera: '', habilidad: '' });
  const [resultados, setResultados] = useState([]);
  const [estado, setEstado] = useState('');
  const [cargando, setCargando] = useState(false);

  const buscar = async (event) => {
    event?.preventDefault();
    setCargando(true);
    setEstado('');

    try {
      const usuarios = await api.buscarUsuarios({ ...filtros, excluir: usuarioId });
      setResultados(usuarios);
      setEstado(`${usuarios.length} perfil(es) encontrados`);
    } catch (error) {
      setEstado(error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    buscar();
  }, [usuarioId]);

  const conectar = async (conectadoId) => {
    setEstado('');

    try {
      await api.crearConexion({ usuario_id: usuarioId, conectado_id: conectadoId });
      setEstado('Solicitud enviada');
    } catch (error) {
      setEstado(error.message);
    }
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <span className="kicker">Explorar perfiles</span>
          <h2>Busqueda y conexiones</h2>
        </div>
        <Search size={24} />
      </div>

      <form className="search-bar" onSubmit={buscar}>
        <label className="field">
          <span>Carrera</span>
          <input
            value={filtros.carrera}
            onChange={(event) => setFiltros((prev) => ({ ...prev, carrera: event.target.value }))}
          />
        </label>
        <label className="field">
          <span>Habilidad</span>
          <input
            value={filtros.habilidad}
            onChange={(event) => setFiltros((prev) => ({ ...prev, habilidad: event.target.value }))}
          />
        </label>
        <button className="primary" disabled={cargando} type="submit">
          <Search size={18} />
          <span>{cargando ? 'Buscando...' : 'Buscar'}</span>
        </button>
      </form>

      {estado && <p className="status">{estado}</p>}

      <div className="cards-grid">
        {resultados.map((usuario) => (
          <article className="person-card" key={usuario.id}>
            <div>
              <h3>{usuario.nombre}</h3>
              <p>{usuario.carrera || 'Sin carrera'}</p>
              <span>{usuario.habilidades || 'Sin habilidades registradas'}</span>
            </div>
            <button type="button" onClick={() => conectar(usuario.id)} title="Enviar solicitud">
              <Send size={17} />
              <span>Conectar</span>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BuscarPerfiles;
