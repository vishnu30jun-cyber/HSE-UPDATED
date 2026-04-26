import React, { useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import { trainingAPI } from '@services/api';
import { AlertCircle, Edit2, Eye, Loader, Trash2, Users, X } from 'lucide-react';

type ModalMode = 'edit' | 'view';

interface Training {
  id: string;
  title: string;
  date?: string;
  site?: string;
  startDate?: string;
  location?: string;
  trainer?: string;
  category?: string;
  trainingType?: string;
  frequency?: string;
  mode?: string;
  participantsCount?: number;
  participantCount?: number;
  status?: string;
}

interface Participant {
  id: string;
  userId?: string;
  attended?: boolean;
  score?: number;
  certificateUrl?: string;
  user?: {
    firstName?: string;
    lastName?: string;
    email?: string;
  };
}

interface TrainingListProps {
  filters?: {
    status?: string;
    category?: string;
    site?: string;
  };
  onRefresh?: () => void;
  onOpenTraining: (mode: ModalMode, training: Training) => void;
  refreshKey?: number;
}

const getTrainingDate = (training: Training) => training.date || training.startDate || '';
const getTrainingSite = (training: Training) => training.site || training.location || '-';
const getTrainingType = (training: Training) => training.trainingType || training.category || '-';
const getParticipantsCount = (training: Training) =>
  Number(training.participantsCount ?? training.participantCount ?? 0);

const statusLabel = (status?: string) => {
  if (status === 'IN_PROGRESS') return 'In Progress';
  if (status === 'COMPLETED') return 'Completed';
  if (status === 'CANCELLED') return 'Cancelled';
  return 'Planned';
};

const statusBadgeClass = (status?: string) => {
  const base = 'inline-flex rounded-full px-3 py-1 text-xs font-semibold';
  if (status === 'IN_PROGRESS') return `${base} bg-orange-100 text-orange-700`;
  if (status === 'COMPLETED') return `${base} bg-green-100 text-green-700`;
  if (status === 'CANCELLED') return `${base} bg-red-100 text-red-700`;
  return `${base} bg-blue-100 text-blue-700`;
};

const formatDate = (value: string) => {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
};

const TrainingList: React.FC<TrainingListProps> = ({
  filters = {},
  onRefresh,
  onOpenTraining,
  refreshKey = 0,
}) => {
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [participantsOpen, setParticipantsOpen] = useState(false);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [participantsTitle, setParticipantsTitle] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const fetchTrainings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await trainingAPI.getAll(1, 100, filters);
      setTrainings(response.data.data || []);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to load trainings';
      setError(message);
      enqueueSnackbar(message, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrainings();
  }, [filters.status, filters.category, refreshKey]);

  const openTraining = async (mode: ModalMode, training: Training) => {
    try {
      setActionLoading(training.id);
      const response = await trainingAPI.getById(training.id);
      onOpenTraining(mode, response.data);
    } catch (err: any) {
      enqueueSnackbar(err.response?.data?.message || 'Unable to load training details', {
        variant: 'error',
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (training: Training) => {
    if (!window.confirm(`Delete "${training.title}"?`)) return;

    const previousTrainings = trainings;
    setTrainings(current => current.filter(item => item.id !== training.id));

    try {
      setActionLoading(training.id);
      await trainingAPI.delete(training.id);
      enqueueSnackbar('Training deleted successfully', { variant: 'success' });
      onRefresh?.();
    } catch (err: any) {
      setTrainings(previousTrainings);
      enqueueSnackbar(err.response?.data?.message || 'Failed to delete training', {
        variant: 'error',
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleParticipants = async (training: Training) => {
    try {
      setActionLoading(training.id);
      const response = await trainingAPI.getParticipants(training.id);
      setParticipants(response.data || []);
      setParticipantsTitle(training.title);
      setParticipantsOpen(true);
    } catch (err: any) {
      enqueueSnackbar(err.response?.data?.message || 'Unable to load participants', {
        variant: 'error',
      });
    } finally {
      setActionLoading(null);
    }
  };

  if (loading && trainings.length === 0) {
    return (
      <div className="flex min-h-[360px] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-purple-700" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
          <div>
            <p className="font-semibold">Error loading trainings</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1180px]">
            <thead className="border-b border-gray-200 bg-gray-100">
              <tr>
                {[
                  'Date',
                  'Title',
                  'Type',
                  'Site',
                  'Trainer',
                  'Frequency',
                  'Mode',
                  'Attendance',
                  'Status',
                ].map(heading => (
                  <th
                    key={heading}
                    className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 ${
                      heading === 'Attendance' ? 'text-center' : ''
                    }`}
                  >
                    {heading}
                  </th>
                ))}
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {trainings.filter(training => !filters.site || getTrainingSite(training) === filters.site).length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-8 text-center text-sm text-gray-500">
                    No trainings found
                  </td>
                </tr>
              ) : (
                trainings
                  .filter(training => !filters.site || getTrainingSite(training) === filters.site)
                  .map(training => {
                  const isActionLoading = actionLoading === training.id;
                  const participantsCount = getParticipantsCount(training);

                  return (
                    <tr key={training.id} className="transition-colors hover:bg-gray-50">
                      <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">
                        {formatDate(getTrainingDate(training))}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <div className="max-w-xs truncate font-semibold text-gray-900">
                          {training.title}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                        {getTrainingType(training)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                        {getTrainingSite(training)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                        {training.trainer || '-'}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                        {training.frequency || '-'}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                        {training.mode || '-'}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-center text-sm text-gray-600">
                        0 / {participantsCount}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className={statusBadgeClass(training.status)}>
                          {statusLabel(training.status)}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openTraining('view', training)}
                            disabled={isActionLoading}
                            className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-blue-50 hover:text-blue-600 disabled:opacity-50"
                            title="View Training"
                          >
                            {isActionLoading ? (
                              <Loader className="h-4 w-4 animate-spin" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => openTraining('edit', training)}
                            disabled={isActionLoading}
                            className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-orange-50 hover:text-orange-600 disabled:opacity-50"
                            title="Edit Training"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(training)}
                            disabled={isActionLoading}
                            className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                            title="Delete Training"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleParticipants(training)}
                            disabled={isActionLoading}
                            className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-purple-50 hover:text-purple-600 disabled:opacity-50"
                            title="Participants"
                          >
                            <Users className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {participantsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="flex items-start justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Participants</h2>
                <p className="mt-1 text-sm text-gray-500">{participantsTitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setParticipantsOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close participants"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[420px] overflow-y-auto p-6">
              {participants.length === 0 ? (
                <p className="text-center text-sm text-gray-500">No participants found</p>
              ) : (
                <div className="divide-y divide-gray-200">
                  {participants.map(participant => {
                    const name = participant.user
                      ? `${participant.user.firstName || ''} ${participant.user.lastName || ''}`.trim()
                      : '';

                    return (
                      <div
                        key={participant.id}
                        className="flex items-center justify-between gap-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {name || participant.userId || 'Participant'}
                          </p>
                          {participant.user?.email && (
                            <p className="text-xs text-gray-500">{participant.user.email}</p>
                          )}
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            participant.attended
                              ? 'bg-green-100 text-green-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {participant.attended ? 'Completed' : 'Planned'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainingList;
