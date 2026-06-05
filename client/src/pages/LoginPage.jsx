import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { authAPI } from '../services/api';

const LoginPage = () => {
  const [username, setUsername] = useState('demo@matchmaker.com');
  const [password, setPassword] = useState('demo123');
  const [demoCredentials, setDemoCredentials] = useState([]);
  const [showCredentials, setShowCredentials] = useState(false);
  const { login, loading, error } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDemoCredentials();
  }, []);

  const fetchDemoCredentials = async () => {
    try {
      const response = await authAPI.getDemoCredentials();
      setDemoCredentials(response.data);
    } catch (err) {
      console.error('Failed to fetch demo credentials:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(username, password);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-red-600 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">
              💕 Matchmaker
            </h1>
            <p className="text-gray-600">Dashboard for Matchmakers</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                placeholder="your@email.com"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                placeholder="••••••••"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowCredentials(!showCredentials)}
              className="w-full text-sm text-primary hover:underline"
            >
              {showCredentials ? 'Hide' : 'Show'} Demo Credentials
            </button>

            {showCredentials && demoCredentials.length > 0 && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-3">Demo Accounts:</p>
                {demoCredentials.map((cred, idx) => (
                  <div key={idx} className="mb-3 p-3 bg-white rounded border border-gray-200">
                    <p className="text-xs text-gray-600">
                      <strong>Email:</strong> {cred.username}
                    </p>
                    <p className="text-xs text-gray-600">
                      <strong>Password:</strong> {cred.password}
                    </p>
                    <p className="text-xs text-gray-600">
                      <strong>Role:</strong> {cred.role}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setUsername(cred.username);
                        setPassword(cred.password);
                      }}
                      className="mt-2 text-xs text-primary hover:underline"
                    >
                      Use this account
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              This is a demo application for the TDC Matchmaker assignment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
