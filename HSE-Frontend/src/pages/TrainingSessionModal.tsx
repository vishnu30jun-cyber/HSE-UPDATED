import React, { useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import { trainingAPI } from '@services/api';
import { Loader, X } from 'lucide-react';

type ModalMode = 'create' | 'edit' | 'view';

interface TrainingSessionModalProps {
  mode: ModalMode;
  training?: any;
  onClose: () => void;
  onSuccess: () => void;
}

const emptyForm = {
  title: '',
  trainingType: '',
  site: '',
  date: new Date().toISOString().split('T')[0],
  startTime: '',
  endTime: '',
  trainer: '',
  frequency: '',
  mode: '',
  duration: '',
  plannedParticipants: '',
  status: 'SCHEDULED',
  topics: '',
  remarks: '',
};

const inputClass =
  'h-10 w-full rounded-lg border border-gray-300 px-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600';

const textareaClass =
  'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600';

const toDateInput = (value?: string) => {
  if (!value) return new Date().toISOString().split('T')[0];
  return value.split('T')[0];
};

const TrainingSessionModal: React.FC<TrainingSessionModalProps> = ({
  mode,
  training,
  onClose,
  onSuccess,
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const { enqueueSnackbar } = useSnackbar();
  const isReadOnly = mode === 'view';

  useEffect(() => {
    if ((mode === 'edit' || mode === 'view') && training) {
      setFormData({
        title: training.title || '',
        trainingType: training.trainingType || training.category || '',
        site: training.site || training.location || '',
        date: toDateInput(training.date || training.startDate),
        startTime: training.startTime || '',
        endTime: training.endTime || '',
        trainer: training.trainer || '',
        frequency: training.frequency || '',
        mode: training.mode || '',
        duration:
          training.duration !== undefined && training.duration !== null
            ? String(training.duration)
            : '',
        plannedParticipants:
          training.participantsCount !== undefined && training.participantsCount !== null
            ? String(training.participantsCount)
            : '',
        status: training.status || 'SCHEDULED',
        topics: training.topics || '',
        remarks: training.remarks || '',
      });
      return;
    }

    setFormData(emptyForm);
  }, [mode, training]);

  const buildPayload = () => ({
    title: formData.title.trim(),
    trainingType: formData.trainingType.trim(),
    category: formData.trainingType.trim(),
    site: formData.site.trim(),
    date: formData.date,
    startTime: formData.startTime,
    endTime: formData.endTime,
    trainer: formData.trainer.trim(),
    frequency: formData.frequency,
    mode: formData.mode,
    duration: Number(formData.duration || 0),
    participantsCount: Number(formData.plannedParticipants || 0),
    status: formData.status,
    topics: formData.topics.trim(),
    remarks: formData.remarks.trim(),
    description: [formData.topics.trim(), formData.remarks.trim()].filter(Boolean).join('\n\n'),
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isReadOnly) return;

    if (!formData.title.trim() || !formData.trainingType.trim() || !formData.site.trim() || !formData.date) {
      enqueueSnackbar('Please fill Title, Training Type, Site, and Date', { variant: 'warning' });
      return;
    }

    try {
      setLoading(true);
      const payload = buildPayload();

      if (mode === 'create') {
        await trainingAPI.create(payload);
      } else {
        await trainingAPI.update(training.id, payload);
      }

      enqueueSnackbar(
        mode === 'create' ? 'Training session created successfully' : 'Training session updated successfully',
        { variant: 'success' },
      );
      onSuccess();
      onClose();
    } catch (err: any) {
      enqueueSnackbar(err.response?.data?.message || 'Unable to save training session', {
        variant: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const title =
    mode === 'create'
      ? 'New Training Session'
      : mode === 'edit'
      ? 'Edit Training Session'
      : 'Training Session Details';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-gray-200 px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{title}</h2>
            <p className="mt-1 text-sm text-gray-500">
              HO HSE personnel schedules this on the training calendar.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="max-h-[68vh] overflow-y-auto p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Title</label>
                <input
                  type="text"
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Electrical Safety"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Training Type</label>
                <input
                  type="text"
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.trainingType}
                  onChange={e => setFormData({ ...formData, trainingType: e.target.value })}
                  placeholder="Safety"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Site</label>
                <input
                  type="text"
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.site}
                  onChange={e => setFormData({ ...formData, site: e.target.value })}
                  placeholder="Main Site"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Date</label>
                <input
                  type="date"
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Start Time</label>
                <input
                  type="time"
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.startTime}
                  onChange={e => setFormData({ ...formData, startTime: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">End Time</label>
                <input
                  type="time"
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.endTime}
                  onChange={e => setFormData({ ...formData, endTime: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Trainer</label>
                <input
                  type="text"
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.trainer}
                  onChange={e => setFormData({ ...formData, trainer: e.target.value })}
                  placeholder="Trainer name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Frequency</label>
                <select
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.frequency}
                  onChange={e => setFormData({ ...formData, frequency: e.target.value })}
                >
                  <option value="">Select frequency</option>
                  <option value="One Time">One Time</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Annual">Annual</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Mode</label>
                <select
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.mode}
                  onChange={e => setFormData({ ...formData, mode: e.target.value })}
                >
                  <option value="">Select mode</option>
                  <option value="Classroom">Classroom</option>
                  <option value="Online">Online</option>
                  <option value="Toolbox Talk">Toolbox Talk</option>
                  <option value="Practical">Practical</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Duration (hrs)</label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.duration}
                  onChange={e => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="2"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Planned Participants
                </label>
                <input
                  type="number"
                  min="0"
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.plannedParticipants}
                  onChange={e => setFormData({ ...formData, plannedParticipants: e.target.value })}
                  placeholder="25"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Status</label>
                <select
                  disabled={isReadOnly}
                  className={inputClass}
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="SCHEDULED">Planned</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-700">Topics / Agenda</label>
                <textarea
                  disabled={isReadOnly}
                  className={textareaClass}
                  rows={3}
                  value={formData.topics}
                  onChange={e => setFormData({ ...formData, topics: e.target.value })}
                  placeholder="Key topics and agenda"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-700">Remarks</label>
                <textarea
                  disabled={isReadOnly}
                  className={textareaClass}
                  rows={3}
                  value={formData.remarks}
                  onChange={e => setFormData({ ...formData, remarks: e.target.value })}
                  placeholder="Additional remarks"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-lg border border-gray-300 px-4 text-sm font-medium text-gray-700 transition-colors hover:bg-white"
            >
              {isReadOnly ? 'Close' : 'Cancel'}
            </button>
            {!isReadOnly && (
              <button
                type="submit"
                disabled={loading}
                className="flex h-10 items-center gap-2 rounded-lg bg-purple-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-purple-800 disabled:opacity-50"
              >
                {loading && <Loader className="h-4 w-4 animate-spin" />}
                {mode === 'create' ? 'Create Session' : 'Save Changes'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default TrainingSessionModal;
