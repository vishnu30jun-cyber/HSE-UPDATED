import React, { useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import { capaAPI, userAPI, observationAPI, trainingAPI, hiraAPI, auditAPI } from '@services/api';
import type { CAPA, User } from '../types';
import UCUAModal from './ucua-forms/UCUAModal';
import TrainingList from './TrainingList';
import TrainingSessionModal from './TrainingSessionModal';

const statusOptions = ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CLOSED'] as const;

const CAPAPage: React.FC = () => {
  const [capas, setCapas] = useState<CAPA[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMap, setStatusMap] = useState<Record<string, string>>({});
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignedToId: '',
    dueDate: new Date().toISOString().split('T')[0],
  });
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchCapas();
    fetchUsers();
  }, []);

  const fetchCapas = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await capaAPI.getAll(1, 20);
      setCapas(response.data.data || []);
      setStatusMap(
        (response.data.data || []).reduce((map: Record<string, string>, capa: CAPA) => {
          map[capa.id] = capa.status;
          return map;
        }, {}),
      );
    } catch (err: any) {
      setError(err.response?.data?.message || 'Unable to load CAPA list');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await userAPI.getUsers(1, 100);
      setUsers(response.data.data || []);
    } catch (err: any) {
      console.error('Failed to load users');
    }
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    setStatusMap(prev => ({ ...prev, [id]: newStatus }));
  };

  const handleSaveStatus = async (capa: CAPA) => {
    try {
      setLoading(true);
      await capaAPI.update(capa.id, { status: statusMap[capa.id] as any });
      enqueueSnackbar('CAPA status updated', { variant: 'success' });
      fetchCapas();
    } catch (err: any) {
      enqueueSnackbar(err.response?.data?.message || 'Unable to update CAPA', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCAPAsubmit = async () => {
    if (!formData.title || !formData.assignedToId || !formData.dueDate) {
      enqueueSnackbar('Please fill all required fields', { variant: 'warning' });
      return;
    }

    try {
      setLoading(true);
      await capaAPI.create({
        title: formData.title,
        description: formData.description,
        assignedToId: formData.assignedToId,
        dueDate: new Date(formData.dueDate),
      });
      enqueueSnackbar('CAPA created successfully', { variant: 'success' });
      setOpenCreateDialog(false);
      setFormData({
        title: '',
        description: '',
        assignedToId: '',
        dueDate: new Date().toISOString().split('T')[0],
      });
      fetchCapas();
    } catch (err: any) {
      enqueueSnackbar(err.response?.data?.message || 'Unable to create CAPA', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (loading && capas.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            CAPA Management
          </h1>
          <p className="text-gray-600">
            Corrective and Preventive Actions
          </p>
        </div>
        <div className="flex gap-3">
          <button
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            onClick={fetchCapas}
            disabled={loading}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            onClick={() => setOpenCreateDialog(true)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            New CAPA
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {/* CAPA Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  CAPA ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider text-center">
                  Progress
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {capas.map(capa => (
                <tr key={capa.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {capa.capaId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {capa.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {capa.assignedTo
                      ? `${capa.assignedTo.firstName} ${capa.assignedTo.lastName}`
                      : 'Unassigned'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      (statusMap[capa.id] || capa.status) === 'PENDING' ? 'bg-blue-100 text-blue-800' :
                      (statusMap[capa.id] || capa.status) === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' :
                      (statusMap[capa.id] || capa.status) === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {statusMap[capa.id] || capa.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {capa.dueDate ? new Date(capa.dueDate).toLocaleDateString() : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center font-medium text-gray-900">
                    {capa.progressPercentage ?? 0}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <select
                        value={statusMap[capa.id] || capa.status}
                        onChange={e => handleStatusChange(capa.id, e.target.value)}
                        className="px-3 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      >
                        {statusOptions.map(status => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      <button
                        className="px-3 py-1 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 transition-colors"
                        onClick={() => handleSaveStatus(capa)}
                      >
                        Save
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create CAPA Modal */}
      {openCreateDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Create New CAPA</h2>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Implement new safety procedures"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  rows={3}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the corrective or preventive action..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assign To
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.assignedToId}
                  onChange={e => setFormData({ ...formData, assignedToId: e.target.value })}
                  required
                >
                  <option value="">Select User</option>
                  {users.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.firstName} {user.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.dueDate}
                  onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpenCreateDialog(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateCAPAsubmit}
                disabled={loading}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


const ObservationPage: React.FC = () => {
  const [observations, setObservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [, setFormData] = useState({
    type: '',
    description: '',
    location: '',
    severity: 'LOW',
  });
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchObservations();
  }, []);

  const fetchObservations = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await observationAPI.getAll(1, 20);
      setObservations(response.data.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Unable to load observations');
    } finally {
      setLoading(false);
    }
  };

  if (loading && observations.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Observations
        </h1>
        <p className="text-gray-600">
          Track unsafe acts, unsafe conditions, and safe acts
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <div className="flex justify-end mb-6">
        <div className="flex gap-3">
          <button
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            onClick={fetchObservations}
            disabled={loading}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            onClick={() => setOpenCreateDialog(true)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            New Observation
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Obs ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Severity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {observations.map(obs => (
                <tr key={obs.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {obs.observationId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      obs.type === 'UA' ? 'bg-red-100 text-red-800' :
                      obs.type === 'UC' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {obs.type === 'UA' ? 'Unsafe Act' :
                       obs.type === 'UC' ? 'Unsafe Condition' :
                       'Safe Act'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {obs.location}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                    {obs.description}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      obs.severity === 'HIGH' ? 'bg-red-100 text-red-800' :
                      obs.severity === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {obs.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      obs.status === 'CLOSED' ? 'bg-green-100 text-green-800' :
                      obs.status === 'OPEN' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {obs.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(obs.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* UC/UA Modal */}
      <UCUAModal
        isOpen={openCreateDialog}
        onClose={() => {
          setOpenCreateDialog(false);
          setFormData({ type: '', description: '', location: '', severity: 'LOW' });
        }}
        onSubmit={async (data) => {
          try {
            setLoading(true);
            await observationAPI.create({
              type: data.type,
              description: data.description,
              location: data.location,
              severity: data.priority,
            });
            enqueueSnackbar('Observation reported successfully', { variant: 'success' });
            setOpenCreateDialog(false);
            setFormData({ type: '', description: '', location: '', severity: 'LOW' });
            fetchObservations();
          } catch (err: any) {
            enqueueSnackbar(err.response?.data?.message || 'Unable to create observation', { variant: 'error' });
          } finally {
            setLoading(false);
          }
        }}
      />
    </div>
  );
};

const TrainingPage: React.FC = () => {
  const [trainings, setTrainings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  const [selectedTraining, setSelectedTraining] = useState<any | null>(null);
  const [openBulkUploadDialog, setOpenBulkUploadDialog] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [selectedSite, setSelectedSite] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [trainingListRefreshKey, setTrainingListRefreshKey] = useState(0);
  const [bulkFile, setBulkFile] = useState<File | null>(null);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchTrainings();
  }, []);

  const fetchTrainings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await trainingAPI.getAll(1, 100);
      setTrainings(response.data.data || []);
      setTrainingListRefreshKey(current => current + 1);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Unable to load trainings');
    } finally {
      setLoading(false);
    }
  };

  // Download CSV Template
  const handleDownloadTemplate = () => {
    const csvContent = 'Title,Training Type,Site,Date,Start Time,End Time,Trainer,Frequency,Mode,Duration,Planned Participants,Status,Topics,Remarks\nElectrical Safety,Safety,Main Site,2026-04-25,09:00,11:00,John Doe,Annual,Classroom,2,25,SCHEDULED,Electrical safety basics,Bring PPE\nFirst Aid,Emergency,Site A,2026-04-26,10:30,12:00,Jane Smith,Quarterly,Practical,1.5,30,IN_PROGRESS,First aid response,';
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'training-template.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    enqueueSnackbar('Template downloaded successfully', { variant: 'success' });
  };

  const handleBulkUpload = async () => {
    if (!bulkFile) {
      enqueueSnackbar('Please select a file', { variant: 'warning' });
      return;
    }

    try {
      setLoading(true);
      const reader = new FileReader();
      reader.onload = async (e: any) => {
        const csv = e.target.result;
        const lines = csv.split('\n').slice(1);

        for (const line of lines) {
          if (!line.trim()) continue;
          const [
            title,
            trainingType,
            site,
            date,
            startTime,
            endTime,
            trainer,
            frequency,
            sessionMode,
            duration,
            plannedParticipants,
            status,
            topics,
            remarks,
          ] = line.split(',');

          await trainingAPI.create({
            title: title?.trim(),
            trainingType: trainingType?.trim(),
            category: trainingType?.trim(),
            site: site?.trim(),
            date: date?.trim(),
            startTime: startTime?.trim(),
            endTime: endTime?.trim(),
            trainer: trainer?.trim(),
            frequency: frequency?.trim(),
            mode: sessionMode?.trim(),
            duration: Number(duration?.trim() || 0),
            participantsCount: Number(plannedParticipants?.trim() || 0),
            status: status?.trim() || 'SCHEDULED',
            topics: topics?.trim(),
            remarks: remarks?.trim(),
            description: [topics?.trim(), remarks?.trim()].filter(Boolean).join('\n\n'),
          });
        }

        enqueueSnackbar('Bulk upload completed successfully', { variant: 'success' });
        setOpenBulkUploadDialog(false);
        setBulkFile(null);
        fetchTrainings();
      };
      reader.readAsText(bulkFile);
    } catch (err: any) {
      enqueueSnackbar('Bulk upload failed', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Calendar helpers
  const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  
  const getTrainingsForDate = (day: number) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return trainings.filter(t => {
      const startDate = new Date(t.startDate).toISOString().split('T')[0];
      if (selectedSite !== 'all' && t.location !== selectedSite) return false;
      if (selectedStatus !== 'all' && t.status !== selectedStatus) return false;
      return startDate === dateStr;
    });
  };

  // Stats
  const totalSessions = trainings.length;
  const plannedSessions = trainings.filter(t => t.status === 'SCHEDULED' || t.status === 'PENDING').length;
  const completedSessions = trainings.filter(t => t.status === 'COMPLETED').length;
  const totalParticipants = trainings.reduce(
    (sum, t) => sum + (Number(t.participantsCount ?? t.participantCount) || 0),
    0,
  );

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  const goToToday = () => setCurrentMonth(new Date());

  const handleOpenTraining = (mode: 'edit' | 'view', training: any) => {
    setSelectedTraining(training);
    setModalMode(mode);
    setIsModalOpen(true);
  };

  const monthName = currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });
  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i);

  if (loading && trainings.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Training Management</h1>
        <p className="text-gray-600">HO planner & site attendance — calendar, bulk upload & participant tracking</p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={handleDownloadTemplate}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Template
        </button>
        <button
          onClick={() => setOpenBulkUploadDialog(true)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          Bulk Upload
        </button>
        <button
          onClick={() => {
            setSelectedTraining(null);
            setModalMode('create');
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          New Session
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-gray-900 mb-2">{totalSessions}</div>
          <p className="text-gray-600 text-sm">Total Sessions</p>
        </div>
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-blue-600 mb-2">{plannedSessions}</div>
          <p className="text-gray-600 text-sm">Planned</p>
        </div>
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-green-600 mb-2">{completedSessions}</div>
          <p className="text-gray-600 text-sm">Completed</p>
        </div>
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-purple-600 mb-2">{totalParticipants}</div>
          <p className="text-gray-600 text-sm">Total Participants</p>
        </div>
      </div>

      {/* Filters & View Toggle - Row 1 */}
      <div className="flex justify-between items-center gap-4">
        {/* LEFT: View Toggle */}
        <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode('calendar')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${viewMode === 'calendar' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-700 hover:text-gray-900'}`}
          >
            Calendar
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-700 hover:text-gray-900'}`}
          >
            List
          </button>
        </div>

        {/* RIGHT: Filters */}
        <div className="flex gap-3">
          <select
            value={selectedSite}
            onChange={(e) => setSelectedSite(e.target.value)}
            className="h-10 px-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm bg-white"
          >
            <option value="all">All Sites</option>
            {Array.from(new Set(trainings.map(t => t.location))).map(site => (
              <option key={site} value={site}>{site || 'Unassigned'}</option>
            ))}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="h-10 px-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm bg-white"
          >
            <option value="all">All Status</option>
            <option value="SCHEDULED">Planned</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Calendar or List View */}
      {viewMode === 'calendar' ? (
        <div className="mt-4 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          {/* Calendar Header - Row 2 */}
          <div className="flex justify-between items-center mb-6">
            {/* LEFT: Month Title */}
            <h2 className="text-xl font-bold text-gray-900">{monthName}</h2>
            
            {/* RIGHT: Navigation Buttons */}
            <div className="flex gap-2">
              <button
                onClick={prevMonth}
                className="h-10 px-3 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors"
              >
                ‹
              </button>
              <button
                onClick={goToToday}
                className="h-10 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors"
              >
                Today
              </button>
              <button
                onClick={nextMonth}
                className="h-10 px-3 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors"
              >
                ›
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="space-y-4">
            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center font-semibold text-gray-600 text-sm py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {emptyDays.map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square bg-gray-50 rounded-lg" />
              ))}
              {days.map(day => {
                const dayTrainings = getTrainingsForDate(day);
                const isToday = day === new Date().getDate() && currentMonth.getMonth() === new Date().getMonth() && currentMonth.getFullYear() === new Date().getFullYear();

                return (
                  <div
                    key={day}
                    className={`aspect-square rounded-lg border-2 p-2 overflow-y-auto ${
                      isToday ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className={`text-sm font-semibold mb-1 ${isToday ? 'text-green-700' : 'text-gray-900'}`}>
                      {day}
                    </div>
                    <div className="space-y-1">
                      {dayTrainings.slice(0, 2).map((training, idx) => (
                        <div
                          key={idx}
                          className="bg-green-100 text-green-700 rounded-md px-2 py-1 text-xs font-medium truncate"
                          title={training.title}
                        >
                          {training.title}
                        </div>
                      ))}
                      {dayTrainings.length > 2 && (
                        <div className="text-xs text-gray-500">+{dayTrainings.length - 2} more</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <TrainingList
          filters={{
            status:
              selectedStatus !== 'all'
                ? selectedStatus
                : undefined,
            category: undefined,
            site: selectedSite !== 'all' ? selectedSite : undefined,
          }}
          onOpenTraining={handleOpenTraining}
          onRefresh={fetchTrainings}
          refreshKey={trainingListRefreshKey}
        />
      )}

      {isModalOpen && (
        <TrainingSessionModal
          mode={modalMode}
          training={selectedTraining}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedTraining(null);
          }}
          onSuccess={fetchTrainings}
        />
      )}

      {openBulkUploadDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-xl font-bold text-gray-900">Bulk Upload</h2>
            </div>

            <div className="p-6">
              <div className="rounded-lg border-2 border-dashed border-gray-300 p-6 text-center">
                <input
                  type="file"
                  accept=".csv"
                  onChange={e => setBulkFile(e.target.files?.[0] || null)}
                  className="hidden"
                  id="training-csv-input"
                />
                <label htmlFor="training-csv-input" className="cursor-pointer">
                  <svg className="mx-auto mb-3 h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <p className="text-sm text-gray-600">
                    {bulkFile ? bulkFile.name : 'Click to select CSV file'}
                  </p>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4">
              <button
                type="button"
                onClick={() => {
                  setOpenBulkUploadDialog(false);
                  setBulkFile(null);
                }}
                className="h-10 rounded-lg border border-gray-300 px-4 text-sm font-medium text-gray-700 transition-colors hover:bg-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleBulkUpload}
                disabled={loading || !bulkFile}
                className="h-10 rounded-lg bg-purple-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-purple-800 disabled:opacity-50"
              >
                {loading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const HIRAPage: React.FC = () => {
  const [hiras, setHiras] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    department: '',
    hazards: '',
    riskLevel: 'MEDIUM',
    mitigation: '',
    date: new Date().toISOString().split('T')[0],
  });
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchHIRAs();
  }, []);

  const fetchHIRAs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await hiraAPI.getAll(1, 20);
      setHiras(response.data.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Unable to load risk assessments');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSubmit = async () => {
    if (!formData.title || !formData.department) {
      enqueueSnackbar('Please fill all required fields', { variant: 'warning' });
      return;
    }

    try {
      setLoading(true);
      await hiraAPI.create({
        ...formData,
        date: new Date(formData.date),
      });
      enqueueSnackbar('Risk assessment created successfully', { variant: 'success' });
      setOpenCreateDialog(false);
      setFormData({
        title: '',
        description: '',
        department: '',
        hazards: '',
        riskLevel: 'MEDIUM',
        mitigation: '',
        date: new Date().toISOString().split('T')[0],
      });
      fetchHIRAs();
    } catch (err: any) {
      enqueueSnackbar(err.response?.data?.message || 'Unable to create assessment', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (loading && hiras.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Risk Assessments (HIRA)
        </h1>
        <p className="text-gray-600">
          Hazard Identification and Risk Assessment records
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <div className="flex justify-end mb-6">
        <div className="flex gap-3">
          <button
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            onClick={fetchHIRAs}
            disabled={loading}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            onClick={() => setOpenCreateDialog(true)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            New Assessment
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hazards
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {hiras.map(hira => (
                <tr key={hira.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {hira.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {hira.department || '-'}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                    {hira.hazards || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      hira.riskLevel === 'HIGH' ? 'bg-red-100 text-red-800' :
                      hira.riskLevel === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {hira.riskLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(hira.date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create HIRA Modal */}
      {openCreateDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Create Risk Assessment</h2>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Chemical Hazard Assessment"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  rows={2}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.department}
                  onChange={e => setFormData({ ...formData, department: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hazards Identified
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  rows={2}
                  value={formData.hazards}
                  onChange={e => setFormData({ ...formData, hazards: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Risk Level
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.riskLevel}
                  onChange={e => setFormData({ ...formData, riskLevel: e.target.value })}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mitigation Measures
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  rows={2}
                  value={formData.mitigation}
                  onChange={e => setFormData({ ...formData, mitigation: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpenCreateDialog(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateSubmit}
                disabled={loading}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AuditPage: React.FC = () => {
  const [audits, setAudits] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    auditDate: new Date().toISOString().split('T')[0],
    department: '',
    auditedBy: '',
  });
  const [users, setUsers] = useState<User[]>([]);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchAudits();
    fetchUsers();
  }, []);

  const fetchAudits = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await auditAPI.getAll(1, 20);
      setAudits(response.data.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Unable to load audits');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await userAPI.getUsers(1, 100);
      setUsers(response.data.data || []);
    } catch (err: any) {
      console.error('Failed to load users');
    }
  };

  const handleCreateSubmit = async () => {
    if (!formData.title || !formData.auditDate) {
      enqueueSnackbar('Please fill all required fields', { variant: 'warning' });
      return;
    }

    try {
      setLoading(true);
      await auditAPI.create({
        ...formData,
        auditDate: new Date(formData.auditDate),
      });
      enqueueSnackbar('Audit created successfully', { variant: 'success' });
      setOpenCreateDialog(false);
      setFormData({
        title: '',
        description: '',
        auditDate: new Date().toISOString().split('T')[0],
        department: '',
        auditedBy: '',
      });
      fetchAudits();
    } catch (err: any) {
      enqueueSnackbar(err.response?.data?.message || 'Unable to create audit', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (loading && audits.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Audit Management
        </h1>
        <p className="text-gray-600">
          Internal audit planning and non-conformance tracking
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <div className="flex justify-end mb-6">
        <div className="flex gap-3">
          <button
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            onClick={fetchAudits}
            disabled={loading}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            onClick={() => setOpenCreateDialog(true)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            New Audit
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Audit Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Audited By
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {audits.map(audit => (
                <tr key={audit.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {audit.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {audit.department || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(audit.auditDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {audit.auditedBy || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      audit.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                      audit.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {audit.status || 'PENDING'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Audit Modal */}
      {openCreateDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Create New Audit</h2>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Q4 2024 Safety Audit"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  rows={2}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.department}
                  onChange={e => setFormData({ ...formData, department: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Audit Date
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.auditDate}
                  onChange={e => setFormData({ ...formData, auditDate: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Audited By
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={formData.auditedBy}
                  onChange={e => setFormData({ ...formData, auditedBy: e.target.value })}
                >
                  <option value="">Select User</option>
                  {users.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.firstName} {user.lastName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpenCreateDialog(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateSubmit}
                disabled={loading}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export { CAPAPage, ObservationPage, TrainingPage, HIRAPage, AuditPage };
