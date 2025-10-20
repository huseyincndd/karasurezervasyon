'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { mockUsers } from '@/lib/mockData';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        router.push('/dashboard');
      } else {
        setError('Geçersiz e-posta adresi. Lütfen tekrar deneyin.');
      }
    } catch (err) {
      setError('Bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-2">Karasu</h1>
          <p className="text-gray-600">Rezervasyon Yönetim Sistemi</p>
        </div>

        {/* Login Card */}
        <Card>
          <CardBody>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Giriş Yap
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="E-posta"
                type="email"
                placeholder="ornek@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Input
                label="Şifre"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full"
              >
                {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
              </Button>
            </form>

            {/* Demo Accounts */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm font-medium text-gray-700 mb-3">
                Demo Hesaplar:
              </p>
              <div className="space-y-2 text-sm">
                {mockUsers.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => {
                      setEmail(user.email);
                      setPassword('demo123');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <span className="font-medium text-gray-900">
                      {user.name}
                    </span>
                    <br />
                    <span className="text-gray-600">{user.email}</span>
                    <span className="text-gray-500 ml-2">
                      ({user.role === 'admin' ? 'Yönetici' : user.role === 'employee' ? 'Çalışan' : 'Müşteri'})
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-3">
                * Şifre kontrolü yapılmamaktadır. Mock verilerle çalışıyor.
              </p>
            </div>
          </CardBody>
        </Card>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Sosyal Medya Ajansı için özel geliştirilmiştir.
        </p>
      </div>
    </div>
  );
}

