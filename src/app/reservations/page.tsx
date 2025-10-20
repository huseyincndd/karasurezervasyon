'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Loading } from '@/components/ui/Loading';
import { ReservationCard } from '@/components/reservations/ReservationCard';
import { Reservation } from '@/types';
import { mockReservations, mockUsers } from '@/lib/mockData';
import { getStatusText } from '@/lib/utils';

export default function ReservationsPage() {
  const router = useRouter();
  const { user, loading, isAuthenticated } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past' | 'cancelled'>('all');
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, loading, router]);

  useEffect(() => {
    if (user) {
      // Kullanıcının rezervasyonlarını getir
      const userReservations = mockReservations
        .filter((r) => r.userId === user.id)
        .sort((a, b) => b.date.getTime() - a.date.getTime());
      setReservations(userReservations);
    }
  }, [user]);

  if (loading) {
    return <Loading />;
  }

  if (!user || user.role !== 'customer') {
    return null;
  }

  const handleCancelClick = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setCancelModalOpen(true);
  };

  const handleCancelConfirm = () => {
    if (selectedReservation) {
      // Mock: Gerçek uygulamada API çağrısı yapılacak
      const updatedReservations = reservations.map((r) =>
        r.id === selectedReservation.id ? { ...r, status: 'cancelled' as const } : r
      );
      setReservations(updatedReservations);
      setCancelModalOpen(false);
      setSelectedReservation(null);
    }
  };

  const filteredReservations = reservations.filter((r) => {
    const now = new Date();
    switch (filter) {
      case 'upcoming':
        return r.date >= now && r.status !== 'cancelled';
      case 'past':
        return r.date < now || r.status === 'completed';
      case 'cancelled':
        return r.status === 'cancelled';
      default:
        return true;
    }
  });

  const filterButtons = [
    { key: 'all' as const, label: 'Tümü', count: reservations.length },
    {
      key: 'upcoming' as const,
      label: 'Yaklaşan',
      count: reservations.filter((r) => r.date >= new Date() && r.status !== 'cancelled').length,
    },
    {
      key: 'past' as const,
      label: 'Geçmiş',
      count: reservations.filter((r) => r.date < new Date() || r.status === 'completed').length,
    },
    {
      key: 'cancelled' as const,
      label: 'İptal',
      count: reservations.filter((r) => r.status === 'cancelled').length,
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Rezervasyonlarım</h1>
            <p className="text-gray-600 mt-1">
              Tüm rezervasyonlarınızı görüntüleyin ve yönetin
            </p>
          </div>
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
        </div>

        {/* Filters */}
        <Card>
          <CardBody>
            <div className="flex flex-wrap gap-2">
              {filterButtons.map((btn) => (
                <button
                  key={btn.key}
                  onClick={() => setFilter(btn.key)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    filter === btn.key
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {btn.label} ({btn.count})
                </button>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Reservations List */}
        {filteredReservations.length === 0 ? (
          <Card>
            <CardBody>
              <div className="text-center py-12">
                <svg
                  className="w-16 h-16 mx-auto mb-4 text-gray-400"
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
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Rezervasyon Bulunamadı
                </h3>
                <p className="text-gray-600 mb-4">
                  {filter === 'all'
                    ? 'Henüz hiç rezervasyonunuz yok.'
                    : 'Bu kategoride rezervasyon bulunamadı.'}
                </p>
                <Button onClick={() => router.push('/reservations/new')}>
                  İlk Rezervasyonunuzu Oluşturun
                </Button>
              </div>
            </CardBody>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredReservations.map((reservation) => {
              const employee = mockUsers.find((u) => u.id === reservation.employeeId);
              return (
                <ReservationCard
                  key={reservation.id}
                  reservation={reservation}
                  user={employee}
                  onCancel={
                    reservation.status !== 'cancelled' ? handleCancelClick : undefined
                  }
                />
              );
            })}
          </div>
        )}

        {/* Cancel Confirmation Modal */}
        <Modal
          isOpen={cancelModalOpen}
          onClose={() => setCancelModalOpen(false)}
          title="Rezervasyonu İptal Et"
        >
          {selectedReservation && (
            <div className="space-y-4">
              <p className="text-gray-700">
                <strong>{selectedReservation.title}</strong> rezervasyonunu iptal etmek
                istediğinizden emin misiniz?
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm text-amber-800">
                  ⚠️ Bu işlem geri alınamaz. İptal edilen rezervasyonu yeniden
                  aktif hale getiremezsiniz.
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setCancelModalOpen(false)}
                  className="flex-1"
                >
                  Vazgeç
                </Button>
                <Button
                  variant="danger"
                  onClick={handleCancelConfirm}
                  className="flex-1"
                >
                  İptal Et
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  );
}

