import { useEffect, useState, useCallback } from 'react';
import * as api from './api/dues';
import { getAccounts, saveAccount, removeAccount } from './utils/savedAccounts';

import Login from './components/Login';
import Register from './components/Register';

import Stats from './components/Stats';
import Filters from './components/Filters';
import DueForm from './components/DueForm';
import DueList from './components/DueList';

export default function App() {
  const [auth, setAuth] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('duesafe_auth')) || null;
    } catch {
      return null;
    }
  });

  const [page, setPage] = useState('login');

  const [dues, setDues] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    search: ''
  });

  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handleSwitchAccount = (account) => {
  localStorage.setItem('duesafe_auth', JSON.stringify(account));
  setAuth(account);
  setDues([]);
  setStats(null);
  setEditing(null);
  setError('');
};

 const handleLogin = (data) => {
  localStorage.setItem('duesafe_auth', JSON.stringify(data));
  saveAccount(data);
  setAuth(data);
  setError('');
};
const handleRemoveAccount = () => {
  if (!auth?.user?.id) return;
  if (!window.confirm(`Remove ${auth.user.name || auth.user.email}?`)) return;

  removeAccount(auth.user.id);

  const rest = getAccounts();
  if (rest.length > 0) {
    handleSwitchAccount(rest[0]);
  } else {
    handleLogout();
  }
};
  const handleLogout = () => {
    localStorage.removeItem('duesafe_auth');
    setAuth(null);
    setDues([]);
    setStats(null);
    setEditing(null);
    setPage('login');
  };

  const load = useCallback(async () => {
    if (!auth?.token) return;

    try {
      setError('');

      const [list, st] = await Promise.all([
        api.getDues(filters),
        api.getStats()
      ]);

      setDues(list);
      setStats(st);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filters, auth]);

  useEffect(() => {
    if (auth?.token) {
      load();
    } else {
      setLoading(false);
    }
  }, [auth, load]);

  const run = async (fn) => {
    try {
      setError('');
      await fn();
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleSave = (data) =>
    run(async () => {
      if (editing) {
        await api.updateDue(editing._id, data);
      } else {
        await api.createDue(data);
      }

      setEditing(null);
    });

  const handleDelete = (id) => {
    if (window.confirm('Delete this due?')) {
      run(() => api.deleteDue(id));
    }
  };

  if (!auth?.token) {
    return page === 'login' ? (
      <Login
        onLogin={handleLogin}
        onSwitch={() => setPage('register')}
      />
    ) : (
      <Register
        onSwitch={() => setPage('login')}
      />
    );
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h1>🛡️ DueSafe</h1>
          <p className="sub">
            Welcome, {auth.user?.name || 'User'}!
          </p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>
         {getAccounts().length > 1 && (
          <>
              <select
                value={auth?.user?.id || ''}
                onChange={(e) => {
                  const acc = getAccounts().find(a => String(a.user.id) === e.target.value);
                  if (acc) handleSwitchAccount(acc);
                }}
              >
                {getAccounts().map(a => (
                  <option key={a.user.id} value={a.user.id}>
                    {a.user.name || a.user.email}
                  </option>
                ))}
              </select>
              <button onClick={handleRemoveAccount}>Remove</button>
              </>
            )}
      </div>

      {error && <div className="error">{error}</div>}

      <Stats stats={stats} />

      <DueForm
        key={editing?._id || 'new'}
        editing={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      <Filters
        filters={filters}
        onChange={setFilters}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <DueList
          dues={dues}
          onEdit={setEditing}
          onDelete={handleDelete}
          onPay={(id) => run(() => api.markPaid(id))}
        />
      )}
    </div>
  );
}