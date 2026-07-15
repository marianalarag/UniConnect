import { useEffect, useState } from 'react';
import { Save, UserRound } from 'lucide-react';
import { api } from '../services/api';

const estadoInicial = {
  nombre: '',
  carrera: '',
  generacion: '',
  bio: '',
  habilidades: ''
};

function Perfil({ usuarioId, onPerfilActualizado }) {
  const [form, setForm] = useState(estadoInicial);
  const [estado, setEstado] = useState('Cargando perfil...');
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    setEstado('Cargando perfil...');
    api.obtenerUsuario(usuarioId)
      .then((usuario) => {
        setForm({
          nombre: usuario.nombre || '',
          carrera: usuario.carrera || '',
          generacion: usuario.generacion || '',
          bio: usuario.bio || '',
          habilidades: usuario.habilidades || ''
        });
        setEstado('');
      })
      .catch((error) => setEstado(error.message));
  }, [usuarioId]);

  const actualizarCampo = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const guardar = async (event) => {
    event.preventDefault();
    setGuardando(true);
    setEstado('');

    try {
      const actualizado = await api.actualizarUsuario(usuarioId, form);
      setEstado('Perfil actualizado');
      onPerfilActualizado((usuarios) =>
        usuarios.map((usuario) => (usuario.id === actualizado.id ? actualizado : usuario))
      );
    } catch (error) {
      setEstado(error.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <span className="kicker">Perfil propio</span>
          <h2>{form.nombre || 'Perfil'}</h2>
        </div>
        <UserRound size={24} />
      </div>

      <form className="profile-form" onSubmit={guardar}>
        <label className="field">
          <span>Nombre</span>
          <input name="nombre" value={form.nombre} onChange={actualizarCampo} />
        </label>

        <div className="form-grid">
          <label className="field">
            <span>Carrera</span>
            <input name="carrera" value={form.carrera} onChange={actualizarCampo} />
          </label>
          <label className="field">
            <span>Generacion</span>
            <input name="generacion" value={form.generacion} onChange={actualizarCampo} />
          </label>
        </div>

        <label className="field">
          <span>Biografia</span>
          <textarea name="bio" rows="5" value={form.bio} onChange={actualizarCampo} />
        </label>

        <label className="field">
          <span>Habilidades</span>
          <input name="habilidades" value={form.habilidades} onChange={actualizarCampo} />
        </label>

        <div className="actions-row">
          <button className="primary" disabled={guardando} type="submit">
            <Save size={18} />
            <span>{guardando ? 'Guardando...' : 'Guardar'}</span>
          </button>
          {estado && <p className="status">{estado}</p>}
        </div>
      </form>
    </section>
  );
}

export default Perfil;
