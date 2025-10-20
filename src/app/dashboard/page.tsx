'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Loading } from '@/components/ui/Loading';
import { mockReservations, mockUsers } from '@/lib/mockData';
import { formatDate } from '@/lib/utils';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return <Loading />;
  }

  if (!user) {
    return null;
  }

  // Kullanıcının rezervasyonlarını al
  const userReservations =
    user.role === 'customer'
      ? mockReservations
          .filter((r) => r.userId === user.id)
          .sort((a, b) => a.date.getTime() - b.date.getTime())
      : mockReservations.sort((a, b) => a.date.getTime() - b.date.getTime());

  const upcomingReservations = userReservations
    .filter((r) => r.status !== 'cancelled' && r.date >= new Date())
    .slice(0, 3);

  const stats = {
    total: userReservations.length,
    upcoming: userReservations.filter(
      (r) => r.status !== 'cancelled' && r.date >= new Date()
    ).length,
    completed: userReservations.filter((r) => r.status === 'completed').length,
    cancelled: userReservations.filter((r) => r.status === 'cancelled').length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Hoş Geldiniz, {user.name}!
          </h1>
          <p className="text-gray-600 mt-1">
            {user.role === 'customer'
              ? 'Rezervasyonlarınızı buradan yönetebilirsiniz.'
              : 'Tüm rezervasyonları buradan görebilir ve yönetebilirsiniz.'}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          {user.role === 'customer' && (
            <Button onClick={() => router.push('/reservations/new')}>
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Yeni Rezervasyon
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => router.push(user.role === 'customer' ? '/reservations' : '/admin')}
          >
            Tüm Rezervasyonları Görüntüle
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Toplam</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {stats.total}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Yaklaşan</p>
                  <p className="text-3xl font-bold text-green-600 mt-1">
                    {stats.upcoming}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Tamamlanan</p>
                  <p className="text-3xl font-bold text-blue-600 mt-1">
                    {stats.completed}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">İptal Edilen</p>
                  <p className="text-3xl font-bold text-red-600 mt-1">
                    {stats.cancelled}
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Upcoming Reservations */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">
              Yaklaşan Rezervasyonlar
            </h2>
          </CardHeader>
          <CardBody>
            {upcomingReservations.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <svg
                  className="w-16 h-16 mx-auto mb-3 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="font-medium">Yaklaşan rezervasyon bulunmuyor</p>
                <p className="text-sm mt-1">
                  Yeni bir rezervasyon oluşturmak için yukarıdaki butonu kullanın.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingReservations.map((reservation) => {
                  const customer = mockUsers.find((u) => u.id === reservation.userId);
                  return (
                    <div
                      key={reservation.id}
                      className="flex items-start justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-gray-900">
                            {reservation.title}
                          </h3>
                          <Badge variant="success">
                            {reservation.status === 'confirmed' ? 'Onaylı' : 'Bekliyor'}
                          </Badge>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>📅 {formatDate(reservation.date)}</p>
                          <p>🕐 {reservation.startTime} - {reservation.endTime}</p>
                          {user.role !== 'customer' && customer && (
                            <p>👤 {customer.name}</p>
                          )}
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          router.push(
                            user.role === 'customer'
                              ? '/reservations'
                              : '/admin'
                          )
                        }
                      >
                        Detay
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
}

