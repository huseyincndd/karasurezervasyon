'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardBody } from '@/components/ui/Card';
import { Loading } from '@/components/ui/Loading';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import {
  ReservationForm,
  ReservationFormData,
} from '@/components/reservations/ReservationForm';
import { formatDate } from '@/lib/utils';

export default function NewReservationPage() {
  const router = useRouter();
  const { user, loading, isAuthenticated } = useAuth();
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [createdReservation, setCreatedReservation] =
    useState<ReservationFormData | null>(null);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return <Loading />;
  }

  if (!user || user.role !== 'customer') {
    return null;
  }

  const handleSubmit = (data: ReservationFormData) => {
    // Mock: Gerçek uygulamada API çağrısı yapılacak
    console.log('New reservation:', data);
    setCreatedReservation(data);
    setSuccessModalOpen(true);

    // Gerçek uygulamada backend'e kayıt edildikten sonra:
    // - Rezervasyon ID'si alınacak
    // - E-posta bildirimi gönderilecek
    // - Veritabanına kaydedilecek
  };

  const handleCancel = () => {
    router.push('/reservations');
  };

  const handleModalClose = () => {
    setSuccessModalOpen(false);
    router.push('/reservations');
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Yeni Rezervasyon</h1>
          <p className="text-gray-600 mt-1">
            Görüşme için uygun bir tarih ve saat seçin
          </p>
        </div>

        {/* Info Card */}
        <Card className="bg-blue-50 border-blue-200">
          <CardBody>
            <div className="flex gap-3">
              <svg
                className="w-6 h-6 text-blue-600 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div className="text-sm text-blue-900">
                <p className="font-medium mb-1">Rezervasyon Bilgisi</p>
                <ul className="list-disc list-inside space-y-1 text-blue-800">
                  <li>Çalışma saatlerimiz: 09:00 - 18:00</li>
                  <li>Her rezervasyon 1 saat sürmektedir</li>
                  <li>Rezervasyonunuz onaylandığında e-posta ile bilgilendirileceksiniz</li>
                  <li>Değişiklik yapmak için en az 24 saat önceden iptal edebilirsiniz</li>
                </ul>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Reservation Form */}
        <Card>
          <CardBody>
            <ReservationForm onSubmit={handleSubmit} onCancel={handleCancel} />
          </CardBody>
        </Card>

        {/* Success Modal */}
        <Modal
          isOpen={successModalOpen}
          onClose={handleModalClose}
          title="Rezervasyon Başarılı!"
        >
          {createdReservation && (
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-green-600"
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
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Rezervasyonunuz Oluşturuldu!
                </h3>
                <p className="text-gray-600">
                  Rezervasyon detaylarınız aşağıdadır:
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Başlık:</span>
                  <span className="font-medium text-gray-900">
                    {createdReservation.title}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tarih:</span>
                  <span className="font-medium text-gray-900">
                    {formatDate(createdReservation.date)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saat:</span>
                  <span className="font-medium text-gray-900">
                    {createdReservation.timeSlot.startTime} -{' '}
                    {createdReservation.timeSlot.endTime}
                  </span>
                </div>
                {createdReservation.description && (
                  <div>
                    <span className="text-gray-600">Açıklama:</span>
                    <p className="text-gray-900 mt-1">
                      {createdReservation.description}
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  📧 Rezervasyonunuz ile ilgili detaylı bilgi e-posta adresinize
                  gönderilecektir. (Mock: E-posta gönderimi aktif değil)
                </p>
              </div>

              <Button onClick={handleModalClose} className="w-full">
                Rezervasyonlarıma Dön
              </Button>
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  );
}

