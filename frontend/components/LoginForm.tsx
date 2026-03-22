'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { login, signup } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login: setAuth } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isSignup) {
        const { token, user } = await signup(email, password);
        setAuth(token, user);
      } else {
        const { token, user } = await login(email, password);
        setAuth(token, user);
      }
      router.replace('/chat');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-chat-bg p-4">
      <div className="w-full max-w-md">
        <div className="bg-sidebar border border-border rounded-2xl p-8 shadow-xl">
          <h1 className="text-2xl font-bold text-center text-gray-100 mb-2">
            {isSignup ? 'Create account' : 'Welcome back'}
          </h1>
          <p className="text-gray-500 text-sm text-center mb-6">
            {isSignup ? 'Sign up to start chatting' : 'Sign in to continue'}
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg bg-input-bg border border-border text-gray-200 placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-400 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 rounded-lg bg-input-bg border border-border text-gray-200 placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                placeholder="••••••••"
              />
              {isSignup && (
                <p className="text-xs text-gray-500 mt-1">At least 6 characters</p>
              )}
            </div>
            {error && (
              <div className="p-3 rounded-lg bg-red-900/30 text-red-400 text-sm">{error}</div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 font-medium text-white transition-colors"
            >
              {loading ? 'Please wait...' : isSignup ? 'Sign up' : 'Sign in'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-gray-500">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => {
                setIsSignup(!isSignup);
                setError('');
              }}
              className="text-emerald-500 hover:underline"
            >
              {isSignup ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
