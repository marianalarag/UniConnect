import { useEffect, useMemo, useState } from 'react';
import { Bell, Newspaper, Search, UserRound } from 'lucide-react';
import { api } from './services/api';
import Perfil from './components/Perfil';
import BuscarPerfiles from './components/BuscarPerfiles';
import SolicitudesConexion from './components/SolicitudesConexion';
import Feed from './components/Feed';

const tabs = [
  { id: 'perfil', label: 'Perfil', icon: UserRound },
  { id: 'buscar', label: 'Buscar', icon: Search },
  { id: 'solicitudes', label: 'Solicitudes', icon: Bell },
  { id: 'feed', label: 'Feed', icon: Newspaper }
];

function App() {
  const [usuarioId, setUsuarioId] = useState(1);
  const [usuarios, setUsuarios] = useState([]);
  const [tab, setTab] = useState('perfil');
  const [apiOnline, setApiOnline] = useState(false);

  useEffect(() => {
    api.health()
      .then(() => setApiOnline(true))
      .catch(() => setApiOnline(false));

    api.buscarUsuarios()
      .then(setUsuarios)
      .catch(() => setUsuarios([]));
  }, []);

  const usuarioActual = useMemo(
    () => usuarios.find((usuario) => Number(usuario.id) === Number(usuarioId)),
    [usuarios, usuarioId]
  );

  const renderTab = () => {
    if (tab === 'perfil') return <Perfil usuarioId={usuarioId} onPerfilActualizado={setUsuarios} />;
    if (tab === 'buscar') return <BuscarPerfiles usuarioId={usuarioId} />;
    if (tab === 'solicitudes') return <SolicitudesConexion usuarioId={usuarioId} />;
    return <Feed usuarioId={usuarioId} />;
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">UC</div>
          <div>
            <h1>UniConnect</h1>
            <p>Red profesional universitaria</p>
          </div>
        </div>

        <label className="field">
          <span>Sesion activa</span>
          <select value={usuarioId} onChange={(event) => setUsuarioId(Number(event.target.value))}>
            {usuarios.map((usuario) => (
              <option key={usuario.id} value={usuario.id}>
                {usuario.nombre}
              </option>
            ))}
          </select>
        </label>

        <div className="session-card">
          <strong>{usuarioActual?.nombre || 'Usuario de prueba'}</strong>
          <span>{usuarioActual?.carrera || 'Sin carrera registrada'}</span>
          <small>{apiOnline ? 'API conectada' : 'API sin respuesta'}</small>
        </div>

        <nav className="tabs" aria-label="Secciones de UniConnect">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={tab === id ? 'active' : ''}
              onClick={() => setTab(id)}
              type="button"
              title={label}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="content">{renderTab()}</main>
    </div>
  );
}

export default App;
