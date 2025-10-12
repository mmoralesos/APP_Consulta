import React, { useState, useEffect, useCallback } from 'react';

// URL base de tu API de backend.
const API_URL = 'http://localhost:3000/api';

// --- Iconos SVG para una mejor interfaz ---
const LoadingSpinner = () => (
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

// --- Componente Principal de la Aplicación ---
function App() {
  const [view, setView] = useState('login');
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [consultas, setConsultas] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Estado para peticiones de autenticación
  const [isFetchingData, setIsFetchingData] = useState(true); // Estado para carga inicial de datos

  const clearMessages = useCallback(() => {
    setTimeout(() => {
      setError('');
      setSuccess('');
    }, 4000);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setView('login');
  }, []);

  const fetchConsultas = useCallback(async () => {
    if (!token) {
        setIsFetchingData(false);
        return;
    };
    setIsFetchingData(true);
    try {
      const response = await fetch(`${API_URL}/consultas`, {
        headers: { 'x-auth-token': token },
      });
      if (!response.ok) {
        if(response.status === 401) handleLogout();
        throw new Error('Error al obtener las consultas.');
      }
      const data = await response.json();
      setConsultas(data);
    } catch (err) {
      setError(err.message);
      clearMessages();
    } finally {
      setIsFetchingData(false);
    }
  }, [token, clearMessages, handleLogout]);

  useEffect(() => {
    if (token) {
      setView('dashboard');
      fetchConsultas();
    } else {
      setView('login');
      setIsFetchingData(false);
    }
  }, [token, fetchConsultas]);

  const handleApiRequest = async (endpoint, method, body, successMessage) => {
    setIsLoading(true);
    setError('');
    setSuccess('');
    try {
      const options = {
        method,
        headers: { 'Content-Type': 'application/json' },
      };
      if (body) options.body = JSON.stringify(body);
      if (token && endpoint !== 'auth/login' && endpoint !== 'auth/register') {
        options.headers['x-auth-token'] = token;
      }
      
      const response = await fetch(`${API_URL}/${endpoint}`, options);
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Ocurrió un error.');

      if (endpoint === 'auth/login') {
        localStorage.setItem('token', data.token);
        setToken(data.token);
      } else if (endpoint === 'auth/register') {
        setSuccess(successMessage);
        setView('login');
      } else {
        setSuccess(successMessage);
        fetchConsultas();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      clearMessages();
    }
  };

  if (isFetchingData) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <LoadingSpinner /> <span className="ml-2 text-gray-600">Cargando aplicación...</span>
        </div>
      );
  }

  return (
    <div className="min-h-screen font-sans text-gray-800">
      {view === 'login' && <AuthPage setView={setView} handleLogin={(creds) => handleApiRequest('auth/login', 'POST', creds)} isLoading={isLoading} error={error} success={success} />}
      {view === 'register' && <AuthPage setView={setView} isRegister handleRegister={(data) => handleApiRequest('auth/register', 'POST', data, '¡Registro exitoso! Ya puedes iniciar sesión.')} isLoading={isLoading} error={error} />}
      {view === 'dashboard' && <DashboardPage 
                                consultas={consultas} 
                                handleLogout={handleLogout} 
                                handleNewConsulta={(data) => handleApiRequest('consultas', 'POST', data, 'Consulta registrada exitosamente.')} 
                                handleDeleteConsulta={(id) => handleApiRequest(`consultas/${id}`, 'DELETE', null, 'Consulta eliminada exitosamente.')}
                                handleUpdateConsulta={(id, data) => handleApiRequest(`consultas/${id}`, 'PUT', data, 'Consulta actualizada exitosamente.')}
                                success={success} 
                                error={error}
                                isLoading={isLoading} />}
    </div>
  );
}

// --- Componente para las Páginas de Autenticación ---
const AuthPage = ({ setView, isRegister = false, handleLogin, handleRegister, isLoading, error, success }) => {
  const [formData, setFormData] = useState(isRegister ? { nombre: '', user: '', password: '' } : { user: '', password: '' });
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); isRegister ? handleRegister(formData) : handleLogin(formData); };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <div className="text-center">
            <h1 className="text-3xl font-bold text-blue-600">Clínica SaludTotal</h1>
            <p className="text-gray-500">{isRegister ? 'Crea tu cuenta para empezar' : 'Bienvenido de vuelta'}</p>
        </div>
        {error && <p className="p-3 text-sm text-center text-red-800 bg-red-100 rounded-md" aria-live="assertive">{error}</p>}
        {success && <p className="p-3 text-sm text-center text-green-800 bg-green-100 rounded-md" aria-live="assertive">{success}</p>}
        <form onSubmit={handleSubmit} className="space-y-6">
          {isRegister && <input name="nombre" type="text" placeholder="Nombre completo" onChange={handleChange} required className="w-full px-4 py-2 text-gray-700 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />}
          <input name="user" type="text" placeholder="Nombre de usuario" onChange={handleChange} required className="w-full px-4 py-2 text-gray-700 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="password" type="password" placeholder="Contraseña" onChange={handleChange} required className="w-full px-4 py-2 text-gray-700 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button type="submit" disabled={isLoading} className="flex items-center justify-center w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-300 disabled:bg-blue-400">
            {isLoading ? <LoadingSpinner /> : (isRegister ? 'Registrarse' : 'Iniciar Sesión')}
          </button>
        </form>
        <p className="text-sm text-center text-gray-500">
          {isRegister ? '¿Ya tienes una cuenta?' : '¿No tienes una cuenta?'}
          <button onClick={() => setView(isRegister ? 'login' : 'register')} className="ml-1 font-semibold text-blue-600 hover:underline">
            {isRegister ? 'Inicia sesión' : 'Regístrate'}
          </button>
        </p>
      </div>
    </div>
  );
};

// --- Componente para el Panel de Control (Dashboard) ---
const DashboardPage = ({ consultas, handleLogout, handleNewConsulta, handleDeleteConsulta, handleUpdateConsulta, success, error, isLoading }) => {
    const [formConsulta, setFormConsulta] = useState({nombre: '', correo: '', mensaje: ''});
    const handleChange = (e) => setFormConsulta({...formConsulta, [e.target.name]: e.target.value });
    const handleSubmit = (e) => { e.preventDefault(); handleNewConsulta(formConsulta); setFormConsulta({nombre: '', correo: '', mensaje: ''}); };

    return (
        <div className="bg-slate-100 min-h-screen">
            <header className="flex items-center justify-between p-4 bg-white shadow-md sticky top-0 z-10">
                <h1 className="text-2xl font-bold text-blue-600">Panel de Administración</h1>
                <button onClick={handleLogout} className="px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors">Cerrar Sesión</button>
            </header>
            <main className="container p-4 mx-auto md:p-8">
                {error && <p className="p-3 mb-4 text-sm text-center text-red-800 bg-red-100 rounded-md" aria-live="assertive">{error}</p>}
                {success && <p className="p-3 mb-4 text-sm text-center text-green-800 bg-green-100 rounded-md" aria-live="assertive">{success}</p>}
                <div className="p-6 mb-8 bg-white rounded-lg shadow-md">
                    <h2 className="mb-4 text-xl font-semibold">Registrar Nueva Cita / Consulta</h2>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <input name="nombre" value={formConsulta.nombre} onChange={handleChange} type="text" placeholder="Nombre del Paciente" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        <input name="correo" value={formConsulta.correo} onChange={handleChange} type="email" placeholder="Correo Electrónico" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        <textarea name="mensaje" value={formConsulta.mensaje} onChange={handleChange} placeholder="Motivo de la consulta..." required rows="1" className="w-full px-4 py-2 border rounded-lg md:col-span-2 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                        <button type="submit" disabled={isLoading} className="flex items-center justify-center w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg md:col-span-1 hover:bg-blue-700 transition-colors disabled:bg-blue-400">
                            {isLoading ? <LoadingSpinner /> : 'Registrar'}
                        </button>
                    </form>
                </div>
                <div>
                    <h2 className="mb-4 text-xl font-semibold">Historial de Consultas</h2>
                    <div className="space-y-4">
                        {consultas.length > 0 ? (
                            consultas.map(c => <ConsultaCard key={c._id} consulta={c} onDelete={handleDeleteConsulta} onUpdate={handleUpdateConsulta} />)
                        ) : (
                            <p className="p-5 text-center text-gray-500 bg-white rounded-lg shadow-md">No hay consultas registradas todavía.</p>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

// --- Componente para mostrar cada Tarjeta de Consulta ---
const ConsultaCard = ({ consulta, onDelete, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({ nombre: consulta.nombre, correo: consulta.correo, mensaje: consulta.mensaje });
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);

    const handleEditChange = (e) => setEditData({ ...editData, [e.target.name]: e.target.value });
    const handleSave = () => { onUpdate(consulta._id, editData); setIsEditing(false); };
    const handleDeleteClick = () => { onDelete(consulta._id); setShowConfirmDelete(false); };

    if (isEditing) {
        return (
            <div className="p-5 bg-white rounded-lg shadow-md space-y-3 animate-pulse-once">
                <input name="nombre" value={editData.nombre} onChange={handleEditChange} className="w-full px-3 py-1 text-lg font-bold border rounded-md" />
                <input name="correo" value={editData.correo} onChange={handleEditChange} className="w-full px-3 py-1 text-sm border rounded-md" />
                <textarea name="mensaje" value={editData.mensaje} onChange={handleEditChange} className="w-full px-3 py-1 mt-1 border rounded-md" />
                <div className="flex justify-end space-x-2">
                    <button onClick={() => setIsEditing(false)} className="px-3 py-1 text-sm text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Cancelar</button>
                    <button onClick={handleSave} className="px-3 py-1 text-sm text-white bg-green-500 rounded-md hover:bg-green-600">Guardar</button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-5 bg-white rounded-lg shadow-md">
            {showConfirmDelete && (
                <div className="fixed inset-0 z-20 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="p-6 bg-white rounded-lg shadow-xl">
                        <h3 className="text-lg font-bold">Confirmar Eliminación</h3>
                        <p className="mt-2 text-sm text-gray-600">¿Estás seguro de que quieres eliminar esta consulta?</p>
                        <div className="flex justify-end mt-4 space-x-2">
                            <button onClick={() => setShowConfirmDelete(false)} className="px-4 py-2 text-sm text-gray-800 bg-gray-200 rounded-md hover:bg-gray-300">Cancelar</button>
                            <button onClick={handleDeleteClick} className="px-4 py-2 text-sm text-white bg-red-600 rounded-md hover:bg-red-700">Eliminar</button>
                        </div>
                    </div>
                </div>
            )}
            <div className="flex flex-wrap items-baseline justify-between">
                <p className="text-lg font-bold text-gray-800">{consulta.nombre}</p>
                <p className="text-sm text-gray-500">{new Date(consulta.fecha).toLocaleString('es-ES')}</p>
            </div>
            <p className="mt-1 text-sm text-gray-600">Correo: {consulta.correo}</p>
            <p className="mt-3 text-gray-700 whitespace-pre-wrap">{consulta.mensaje}</p>
            <div className="flex justify-end mt-4 space-x-2">
                <button onClick={() => setIsEditing(true)} className="px-3 py-1 text-sm font-semibold text-white bg-yellow-500 rounded-md hover:bg-yellow-600">Editar</button>
                <button onClick={() => setShowConfirmDelete(true)} className="px-3 py-1 text-sm font-semibold text-white bg-red-500 rounded-md hover:bg-red-600">Eliminar</button>
            </div>
        </div>
    );
};

export default App;
