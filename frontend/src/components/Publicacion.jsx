import { useEffect, useState } from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { api } from '../services/api';

function Publicacion({ publicacion, usuarioId, onCambio }) {
  const [comentarios, setComentarios] = useState([]);
  const [comentario, setComentario] = useState('');
  const [estado, setEstado] = useState('');
  const [abierto, setAbierto] = useState(false);

  const cargarComentarios = async () => {
    try {
      const data = await api.listarComentarios(publicacion.id);
      setComentarios(data);
    } catch (error) {
      setEstado(error.message);
    }
  };

  useEffect(() => {
    if (abierto) cargarComentarios();
  }, [abierto, publicacion.id]);

  const alternarLike = async () => {
    try {
      await api.alternarLike(publicacion.id, usuarioId);
      onCambio();
    } catch (error) {
      setEstado(error.message);
    }
  };

  const enviarComentario = async (event) => {
    event.preventDefault();
    if (!comentario.trim()) return;

    try {
      await api.crearComentario(publicacion.id, { usuario_id: usuarioId, contenido: comentario });
      setComentario('');
      setAbierto(true);
      cargarComentarios();
    } catch (error) {
      setEstado(error.message);
    }
  };

  return (
    <article className="post-card">
      <header>
        <div>
          <strong>{publicacion.nombre}</strong>
          <span>{publicacion.carrera || 'UniConnect'}</span>
        </div>
        <time dateTime={publicacion.creada_en}>
          {new Date(publicacion.creada_en).toLocaleString('es-MX', {
            dateStyle: 'medium',
            timeStyle: 'short'
          })}
        </time>
      </header>

      <p className="post-content">{publicacion.contenido}</p>

      <div className="post-actions">
        <button
          className={publicacion.me_gusta ? 'liked' : ''}
          type="button"
          onClick={alternarLike}
          title="Me gusta"
        >
          <Heart size={18} />
          <span>{publicacion.likes}</span>
        </button>
        <button type="button" onClick={() => setAbierto((prev) => !prev)} title="Comentarios">
          <MessageCircle size={18} />
          <span>{comentarios.length || 'Comentar'}</span>
        </button>
      </div>

      {estado && <p className="status">{estado}</p>}

      {abierto && (
        <div className="comments">
          <div className="list-stack">
            {comentarios.map((item) => (
              <div className="comment" key={item.id}>
                <strong>{item.nombre}</strong>
                <p>{item.contenido}</p>
              </div>
            ))}
            {!comentarios.length && <p className="empty">Sin comentarios todavia.</p>}
          </div>

          <form className="comment-form" onSubmit={enviarComentario}>
            <input
              value={comentario}
              onChange={(event) => setComentario(event.target.value)}
              placeholder="Escribe un comentario"
            />
            <button type="submit" title="Enviar comentario">
              <Send size={17} />
            </button>
          </form>
        </div>
      )}
    </article>
  );
}

export default Publicacion;
