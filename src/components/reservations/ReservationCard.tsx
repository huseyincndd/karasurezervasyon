import React from 'react';
import { Reservation, User } from '@/types';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate, getStatusColor, getStatusText } from '@/lib/utils';

interface ReservationCardProps {
  reservation: Reservation;
  user?: User;
  onEdit?: (reservation: Reservation) => void;
  onCancel?: (reservation: Reservation) => void;
  onView?: (reservation: Reservation) => void;
  showActions?: boolean;
}

export function ReservationCard({
  reservation,
  user,
  onEdit,
  onCancel,
  onView,
  showActions = true,
}: ReservationCardProps) {
  const getStatusVariant = (status: string) => {
    const variants: Record<string, 'success' | 'warning' | 'danger' | 'info'> = {
      confirmed: 'success',
      pending: 'warning',
      cancelled: 'danger',
      completed: 'info',
    };
    return variants[status] || 'default';
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardBody>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">
                {reservation.title}
              </h3>
              <Badge variant={getStatusVariant(reservation.status)}>
                {getStatusText(reservation.status)}
              </Badge>
            </div>

            {reservation.description && (
              <p className="text-gray-600 text-sm mb-3">
                {reservation.description}
              </p>
            )}

            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-gray-400"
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
                <span>{formatDate(reservation.date)}</span>
              </div>

              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-gray-400"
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
                <span>
                  {reservation.startTime} - {reservation.endTime}
                </span>
              </div>

              {user && (
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <span>{user.name}</span>
                </div>
              )}
            </div>
          </div>

          {showActions && (
            <div className="flex sm:flex-col gap-2">
              {onView && (
                <Button variant="outline" size="sm" onClick={() => onView(reservation)}>
                  Detay
                </Button>
              )}
              {onEdit && reservation.status !== 'cancelled' && (
                <Button variant="ghost" size="sm" onClick={() => onEdit(reservation)}>
                  Düzenle
                </Button>
              )}
              {onCancel && reservation.status !== 'cancelled' && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onCancel(reservation)}
                >
                  İptal
                </Button>
              )}
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  );
}

