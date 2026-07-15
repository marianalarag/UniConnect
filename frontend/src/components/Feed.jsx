import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import { api } from '../services/api';
import Publicacion from './Publicacion';

function Feed({ usuarioId }) {
  const [contenido, setContenido] = useState('');
  const [publicaciones, setPublicaciones] = useState([]);
  const [estado, setEstado] = useState('');

  const cargarFeed = async () => {
    setEstado('');

    try {
      const data = await api.obtenerFeed(usuarioId);
      setPublicaciones(data);
    } catch (error) {
      setEstado(error.message);
    }
  };

  useEffect(() => {
    cargarFeed();
  }, [usuarioId]);

  const publicar = async (event) => {
    event.preventDefault();
    if (!contenido.trim()) return;

    try {
      await api.crearPublicacion({ usuario_id: usuarioId, contenido });
      setContenido('');
      cargarFeed();
    } catch (error) {
      setEstado(error.message);
    }
  };

  return (
    <section className="panel feed-panel">
      <div className="section-heading">
        <div>
          <span className="kicker">Actualizaciones</span>
          <h2>Feed de conexiones</h2>
        </div>
      </div>

      <form className="composer" onSubmit={publicar}>
        <textarea
          rows="3"
          value={contenido}
          onChange={(event) => setContenido(event.target.value)}
          placeholder="Comparte una actualizacion profesional"
        />
        <button className="primary" type="submit">
          <Send size={18} />
          <span>Publicar</span>
        </button>
      </form>

      {estado && <p className="status">{estado}</p>}

      <div className="feed-list">
        {publicaciones.map((publicacion) => (
          <Publicacion
            key={publicacion.id}
            publicacion={publicacion}
            usuarioId={usuarioId}
            onCambio={cargarFeed}
          />
        ))}
        {!publicaciones.length && <p className="empty">El feed esta vacio para este usuario.</p>}
      </div>
    </section>
  );
}

export default Feed;
