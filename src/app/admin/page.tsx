'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Input, TextArea } from '@/components/ui/Input';
import { Loading } from '@/components/ui/Loading';
import { Reservation, ReservationStatus } from '@/types';
import { mockReservations, mockUsers } from '@/lib/mockData';
import { formatDate, getStatusText } from '@/lib/utils';

export default function AdminPage() {
  const router = useRouter();
  const { user, loading, isAuthenticated } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'today'>('all');
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [newStatus, setNewStatus] = useState<ReservationStatus>('confirmed');

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, loading, router]);

  useEffect(() => {
    if (user && (user.role === 'employee' || user.role === 'admin')) {
      // Tüm rezervasyonları getir
      const allReservations = [...mockReservations].sort(
        (a, b) => a.date.getTime() - b.date.getTime()
      );
      setReservations(allReservations);
    }
  }, [user]);

  if (loading) {
    return <Loading />;
  }

  if (!user || (user.role !== 'employee' && user.role !== 'admin')) {
    router.push('/dashboard');
    return null;
  }

  const handleViewDetails = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setDetailModalOpen(true);
  };

  const handleChangeStatus = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setNewStatus(reservation.status);
    setStatusModalOpen(true);
  };

  const handleStatusUpdate = () => {
    if (selectedReservation) {
      const updatedReservations = reservations.map((r) =>
        r.id === selectedReservation.id
          ? { ...r, status: newStatus, updatedAt: new Date() }
          : r
      );
      setReservations(updatedReservations);
      setStatusModalOpen(false);
      setSelectedReservation(null);
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const filteredReservations = reservations.filter((r) => {
    switch (filter) {
      case 'pending':
        return r.status === 'pending';
      case 'confirmed':
        return r.status === 'confirmed';
      case 'today':
        const resDate = new Date(r.date);
        resDate.setHours(0, 0, 0, 0);
        return resDate.getTime() === today.getTime() && r.status !== 'cancelled';
      default:
        return true;
    }
  });

  const stats = {
    total: reservations.length,
    pending: reservations.filter((r) => r.status === 'pending').length,
    confirmed: reservations.filter((r) => r.status === 'confirmed').length,
    today: reservations.filter((r) => {
      const resDate = new Date(r.date);
      resDate.setHours(0, 0, 0, 0);
      return resDate.getTime() === today.getTime() && r.status !== 'cancelled';
    }).length,
  };

  const filterButtons = [
    { key: 'all' as const, label: 'Tümü', count: stats.total },
    { key: 'today' as const, label: 'Bugün', count: stats.today },
    { key: 'pending' as const, label: 'Bekleyen', count: stats.pending },
    { key: 'confirmed' as const, label: 'Onaylı', count: stats.confirmed },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Yönetim Paneli</h1>
          <p className="text-gray-600 mt-1">
            Tüm rezervasyonları görüntüleyin ve yönetin
          </p>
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
                  <p className="text-sm text-gray-600 font-medium">Bugün</p>
                  <p className="text-3xl font-bold text-purple-600 mt-1">
                    {stats.today}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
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
                  <p className="text-sm text-gray-600 font-medium">Bekleyen</p>
                  <p className="text-3xl font-bold text-yellow-600 mt-1">
                    {stats.pending}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-yellow-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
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
                  <p className="text-sm text-gray-600 font-medium">Onaylı</p>
                  <p className="text-3xl font-bold text-green-600 mt-1">
                    {stats.confirmed}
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

        {/* Reservations Table */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">
              Rezervasyonlar
            </h2>
          </CardHeader>
          <CardBody>
            {filteredReservations.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p>Bu kategoride rezervasyon bulunmuyor.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Müşteri
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Başlık
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Tarih & Saat
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Durum
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">
                        İşlemler
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredReservations.map((reservation) => {
                      const customer = mockUsers.find(
                        (u) => u.id === reservation.userId
                      );
                      return (
                        <tr
                          key={reservation.id}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-4 py-4">
                            <div>
                              <p className="font-medium text-gray-900">
                                {customer?.name}
                              </p>
                              <p className="text-sm text-gray-600">
                                {customer?.email}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <p className="font-medium text-gray-900">
                              {reservation.title}
                            </p>
                            {reservation.description && (
                              <p className="text-sm text-gray-600 line-clamp-1">
                                {reservation.description}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-4">
                            <p className="text-gray-900">
                              {formatDate(reservation.date)}
                            </p>
                            <p className="text-sm text-gray-600">
                              {reservation.startTime} - {reservation.endTime}
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            <Badge
                              variant={
                                reservation.status === 'confirmed'
                                  ? 'success'
                                  : reservation.status === 'pending'
                                  ? 'warning'
                                  : reservation.status === 'cancelled'
                                  ? 'danger'
                                  : 'info'
                              }
                            >
                              {getStatusText(reservation.status)}
                            </Badge>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewDetails(reservation)}
                              >
                                Detay
                              </Button>
                              {reservation.status !== 'cancelled' && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleChangeStatus(reservation)}
                                >
                                  Durum
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardBody>
        </Card>

        {/* Detail Modal */}
        <Modal
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          title="Rezervasyon Detayları"
        >
          {selectedReservation && (
            <div className="space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Müşteri
                  </label>
                  <p className="text-gray-900 mt-1">
                    {mockUsers.find((u) => u.id === selectedReservation.userId)?.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {mockUsers.find((u) => u.id === selectedReservation.userId)?.email}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Başlık
                  </label>
                  <p className="text-gray-900 mt-1">{selectedReservation.title}</p>
                </div>

                {selectedReservation.description && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Açıklama
                    </label>
                    <p className="text-gray-900 mt-1">
                      {selectedReservation.description}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Tarih
                    </label>
                    <p className="text-gray-900 mt-1">
                      {formatDate(selectedReservation.date)}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Saat
                    </label>
                    <p className="text-gray-900 mt-1">
                      {selectedReservation.startTime} -{' '}
                      {selectedReservation.endTime}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Durum
                  </label>
                  <div className="mt-1">
                    <Badge
                      variant={
                        selectedReservation.status === 'confirmed'
                          ? 'success'
                          : selectedReservation.status === 'pending'
                          ? 'warning'
                          : selectedReservation.status === 'cancelled'
                          ? 'danger'
                          : 'info'
                      }
                    >
                      {getStatusText(selectedReservation.status)}
                    </Badge>
                  </div>
                </div>
              </div>

              <Button onClick={() => setDetailModalOpen(false)} className="w-full">
                Kapat
              </Button>
            </div>
          )}
        </Modal>

        {/* Status Change Modal */}
        <Modal
          isOpen={statusModalOpen}
          onClose={() => setStatusModalOpen(false)}
          title="Durum Değiştir"
        >
          {selectedReservation && (
            <div className="space-y-4">
              <p className="text-gray-700">
                <strong>{selectedReservation.title}</strong> rezervasyonunun durumunu
                değiştirin:
              </p>

              <div className="space-y-2">
                {(['pending', 'confirmed', 'completed', 'cancelled'] as const).map(
                  (status) => (
                    <label
                      key={status}
                      className="flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                      <input
                        type="radio"
                        name="status"
                        value={status}
                        checked={newStatus === status}
                        onChange={(e) =>
                          setNewStatus(e.target.value as ReservationStatus)
                        }
                        className="w-4 h-4 text-blue-600"
                      />
                      <Badge
                        variant={
                          status === 'confirmed'
                            ? 'success'
                            : status === 'pending'
                            ? 'warning'
                            : status === 'cancelled'
                            ? 'danger'
                            : 'info'
                        }
                      >
                        {getStatusText(status)}
                      </Badge>
                    </label>
                  )
                )}
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStatusModalOpen(false)}
                  className="flex-1"
                >
                  İptal
                </Button>
                <Button onClick={handleStatusUpdate} className="flex-1">
                  Güncelle
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  );
}

