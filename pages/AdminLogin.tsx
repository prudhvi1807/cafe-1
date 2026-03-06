import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Coffee, Lock, User, ArrowRight } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await login(email, password)) {
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-cafe-900 flex items-center justify-center p-4">
      <div className="bg-cafe-800 w-full max-w-md p-8 rounded-2xl border border-cafe-700 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-cafe-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <Coffee className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-white mb-2">Lumière Admin</h1>
          <p className="text-cafe-muted">Enter your secure passcode to access dashboard.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <div className="relative mb-4">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-cafe-muted w-5 h-5" />
              <input
                type="email"
                autoFocus
                required
                placeholder="Email Address"
                className={`w-full bg-cafe-900 border ${error ? 'border-red-500' : 'border-cafe-700'} rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cafe-accent transition-colors`}
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-cafe-muted w-5 h-5" />
              <input
                type="password"
                required
                placeholder="Password"
                className={`w-full bg-cafe-900 border ${error ? 'border-red-500' : 'border-cafe-700'} rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cafe-accent transition-colors`}
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            {error && <p className="text-red-500 text-sm mt-2 ml-1">Invalid email or password</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-cafe-accent text-white font-bold py-3 rounded-lg hover:bg-cafe-accentHover transition-colors flex items-center justify-center gap-2"
          >
            Access Dashboard <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-cafe-700 mt-8">
          Lumière Café POS System • v1.0.0
        </p>
      </div>
    </div>
  );
};