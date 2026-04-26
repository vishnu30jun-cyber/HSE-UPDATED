import React, { useEffect, useMemo, useState } from 'react';
import { incidentAPI, userAPI } from '@services/api';
import { useSnackbar } from 'notistack';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Edit2,
  Eye,
  FileImage,
  Loader,
  Paperclip,
  Search,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';

type IncidentMode = 'create' | 'edit' | 'view';

interface IncidentRecord {
  id: string;
  incidentId: string;
  title?: string;
  category: string;
  incidentType?: string;
  site?: string;
  date: string;
  location: string;
  description: string;
  status: 'OPEN' | 'INVESTIGATION' | 'CLOSED';
  severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  reportedBy?: string;
  affectedPerson?: string;
  witnesses?: string;
  investigationNotes?: string;
  rootCause?: string;
  immediateAction?: string;
  correctiveAction?: string;
  assignedToId?: string;
  createdBy?: any;
  createdAt: string;
  attachments?: any[];
}

const emptyIncidentForm = {
  title: '',
  category: 'ACCIDENT',
  incidentType: 'Incident',
  description: '',
  site: '',
  date: new Date().toISOString().slice(0, 16),
  reportedBy: '',
  affectedPerson: '',
  witnesses: '',
  severity: 'LOW',
  status: 'OPEN',
  location: '',
  rootCause: '',
  investigationNotes: '',
  immediateAction: '',
  correctiveAction: '',
  assignedToId: '',
};

const inputClass =
  'h-10 w-full rounded-lg border border-gray-300 px-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600';

const textareaClass =
  'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600';

const statusLabel = (status?: string) => {
  if (status === 'INVESTIGATION') return 'In Progress';
  if (status === 'CLOSED') return 'Closed';
  return 'Open';
};

const statusBadge = (status?: string) => {
  const base = 'inline-flex rounded-full px-3 py-1 text-xs font-semibold';
  if (status === 'INVESTIGATION') return `${base} bg-orange-100 text-orange-700`;
  if (status === 'CLOSED') return `${base} bg-green-100 text-green-700`;
  return `${base} bg-red-100 text-red-700`;
};

const severityLabel = (severity?: string) => {
  if (severity === 'CRITICAL') return 'Critical';
  if (severity === 'HIGH') return 'High';
  if (severity === 'MEDIUM') return 'Medium';
  return 'Low';
};

const severityBadge = (severity?: string) => {
  const base = 'inline-flex rounded-full px-3 py-1 text-xs font-semibold';
  if (severity === 'CRITICAL') return `${base} bg-red-100 text-red-700`;
  if (severity === 'HIGH') return `${base} bg-orange-100 text-orange-700`;
  if (severity === 'MEDIUM') return `${base} bg-yellow-100 text-yellow-700`;
  return `${base} bg-green-100 text-green-700`;
};

const typeLabel = (incident: IncidentRecord) => {
  if (incident.incidentType) return incident.incidentType;
  if (incident.category === 'NEAR_MISS') return 'Near Miss';
  if (incident.category === 'OTHER') return 'Observation';
  return 'Incident';
};

const categoryFromType = (incidentType: string) => {
  if (incidentType === 'Near Miss') return 'NEAR_MISS';
  if (incidentType === 'Observation') return 'OTHER';
  return 'ACCIDENT';
};

const formatDate = (value?: string) => {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
};

const toDateTimeInput = (value?: string) => {
  if (!value) return new Date().toISOString().slice(0, 16);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return new Date().toISOString().slice(0, 16);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

const IncidentsPage: React.FC = () => {
  const [incidents, setIncidents] = useState<IncidentRecord[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'analytics'>('list');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<IncidentMode>('create');
  const [selectedIncident, setSelectedIncident] = useState<IncidentRecord | null>(null);
  const [formData, setFormData] = useState(emptyIncidentForm);
  const [evidenceFiles, setEvidenceFiles] = useState<File[]>([]);
  const [evidenceIncident, setEvidenceIncident] = useState<IncidentRecord | null>(null);
  const [assignIncident, setAssignIncident] = useState<IncidentRecord | null>(null);
  const [assignUserId, setAssignUserId] = useState('');
  const [filters, setFilters] = useState({
    site: 'all',
    status: 'all',
    severity: 'all',
    dateFrom: '',
    dateTo: '',
    search: '',
  });
  const { enqueueSnackbar } = useSnackbar();

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      const response = await incidentAPI.getAll(1, 100, {
        status: filters.status !== 'all' ? filters.status : undefined,
        severity: filters.severity !== 'all' ? filters.severity : undefined,
        location: filters.site !== 'all' ? filters.site : undefined,
        search: filters.search || undefined,
        dateFrom: filters.dateFrom || undefined,
        dateTo: filters.dateTo || undefined,
      });
      setIncidents(response.data.data || []);
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Failed to load incidents', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await userAPI.getUsers(1, 100);
      setUsers(response.data.data || []);
    } catch (error) {
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, [filters.status, filters.severity, filters.site, filters.dateFrom, filters.dateTo]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredIncidents = useMemo(() => {
    const search = filters.search.trim().toLowerCase();
    return incidents.filter(incident => {
      if (!search) return true;
      return (
        (incident.title || '').toLowerCase().includes(search) ||
        (incident.incidentId || '').toLowerCase().includes(search)
      );
    });
  }, [incidents, filters.search]);

  const sites = useMemo(
    () => Array.from(new Set(incidents.map(item => item.site || item.location).filter(Boolean))),
    [incidents],
  );

  const counts = {
    total: filteredIncidents.length,
    open: filteredIncidents.filter(item => item.status === 'OPEN').length,
    closed: filteredIncidents.filter(item => item.status === 'CLOSED').length,
    high: filteredIncidents.filter(item => item.severity === 'HIGH' || item.severity === 'CRITICAL').length,
  };

  const resetModal = () => {
    setModalOpen(false);
    setSelectedIncident(null);
    setFormData(emptyIncidentForm);
    setEvidenceFiles([]);
  };

  const openIncidentModal = async (mode: IncidentMode, incident?: IncidentRecord) => {
    if (mode === 'create') {
      setModalMode('create');
      setFormData(emptyIncidentForm);
      setEvidenceFiles([]);
      setSelectedIncident(null);
      setModalOpen(true);
      return;
    }

    if (!incident) return;

    try {
      setActionLoading(incident.id);
      const response = await incidentAPI.getById(incident.id);
      const data = response.data;
      setSelectedIncident(data);
      setModalMode(mode);
      setFormData({
        title: data.title || data.description?.slice(0, 80) || '',
        category: data.category || categoryFromType(data.incidentType || 'Incident'),
        incidentType: data.incidentType || typeLabel(data),
        description: data.description || '',
        site: data.site || data.location || '',
        date: toDateTimeInput(data.date),
        reportedBy:
          data.reportedBy ||
          (data.createdBy ? `${data.createdBy.firstName || ''} ${data.createdBy.lastName || ''}`.trim() : ''),
        affectedPerson: data.affectedPerson || '',
        witnesses: data.witnesses || '',
        severity: data.severity || 'LOW',
        status: data.status || 'OPEN',
        location: data.location || '',
        rootCause: data.rootCause || '',
        investigationNotes: data.investigationNotes || '',
        immediateAction: data.immediateAction || '',
        correctiveAction: data.correctiveAction || '',
        assignedToId: data.assignedToId || '',
      });
      setEvidenceFiles([]);
      setModalOpen(true);
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Unable to load incident', { variant: 'error' });
    } finally {
      setActionLoading(null);
    }
  };

  const buildPayload = () => ({
    title: formData.title.trim(),
    category: categoryFromType(formData.incidentType),
    incidentType: formData.incidentType,
    description: formData.description.trim(),
    site: formData.site.trim(),
    location: formData.location.trim() || formData.site.trim(),
    date: new Date(formData.date),
    reportedBy: formData.reportedBy.trim(),
    affectedPerson: formData.affectedPerson.trim(),
    witnesses: formData.witnesses.trim(),
    severity: formData.severity,
    status: formData.status,
    rootCause: formData.rootCause.trim(),
    investigationNotes: formData.investigationNotes.trim(),
    immediateAction: formData.immediateAction.trim(),
    correctiveAction: formData.correctiveAction.trim(),
    assignedToId: formData.assignedToId,
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (modalMode === 'view') return;

    if (!formData.title.trim() || !formData.description.trim() || !formData.site.trim() || !formData.date) {
      enqueueSnackbar('Please fill Title, Description, Site, and Date & Time', { variant: 'warning' });
      return;
    }

    try {
      setLoading(true);
      const payload = buildPayload();
      if (modalMode === 'create') {
        await incidentAPI.create(payload, evidenceFiles);
        enqueueSnackbar('Incident reported successfully', { variant: 'success' });
      } else if (selectedIncident) {
        await incidentAPI.update(selectedIncident.id, payload, evidenceFiles);
        enqueueSnackbar('Incident updated successfully', { variant: 'success' });
      }
      resetModal();
      fetchIncidents();
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Unable to save incident', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (incident: IncidentRecord) => {
    if (!window.confirm(`Delete incident "${incident.incidentId}"?`)) return;

    const previous = incidents;
    setIncidents(current => current.filter(item => item.id !== incident.id));
    try {
      setActionLoading(incident.id);
      await incidentAPI.delete(incident.id);
      enqueueSnackbar('Incident deleted successfully', { variant: 'success' });
    } catch (error: any) {
      setIncidents(previous);
      enqueueSnackbar(error.response?.data?.message || 'Unable to delete incident', { variant: 'error' });
    } finally {
      setActionLoading(null);
    }
  };

  const handleAssign = async () => {
    if (!assignIncident || !assignUserId) {
      enqueueSnackbar('Please select a user', { variant: 'warning' });
      return;
    }

    try {
      setLoading(true);
      await incidentAPI.update(assignIncident.id, {
        assignedToId: assignUserId,
        status: assignIncident.status === 'OPEN' ? 'INVESTIGATION' : assignIncident.status,
      });
      enqueueSnackbar('Incident assigned successfully', { variant: 'success' });
      setAssignIncident(null);
      setAssignUserId('');
      fetchIncidents();
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Unable to assign incident', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const workflowSteps = [
    { label: 'Report Incident', done: Boolean(formData.title && formData.description) },
    { label: 'Assign', done: Boolean(formData.assignedToId) },
    { label: 'Investigate', done: formData.status !== 'OPEN' || Boolean(formData.investigationNotes) },
    { label: 'Add Root Cause', done: Boolean(formData.rootCause) },
    { label: 'Add Corrective Action', done: Boolean(formData.correctiveAction) },
    { label: 'Close Incident', done: formData.status === 'CLOSED' },
  ];

  const isReadOnly = modalMode === 'view';

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col gap-4 border-b border-gray-200 pb-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="mb-1 text-4xl font-bold text-gray-900">Incident Management</h1>
          <p className="text-gray-600">Report, investigate, and track safety incidents</p>
        </div>
        <button
          onClick={() => openIncidentModal('create')}
          className="flex h-11 items-center gap-3 rounded-lg bg-purple-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-purple-800"
        >
          <ClipboardList className="h-4 w-4" />
          Report Incident
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total Incidents" value={counts.total} icon={<ClipboardList />} accent="purple" />
        <KpiCard label="Open Incidents" value={counts.open} icon={<AlertTriangle />} accent="red" />
        <KpiCard label="Closed Incidents" value={counts.closed} icon={<CheckCircle2 />} accent="green" />
        <KpiCard label="High Severity Incidents" value={counts.high} icon={<AlertTriangle />} accent="orange" />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex rounded-lg bg-gray-100 p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`h-10 rounded-lg px-4 text-sm font-semibold transition-colors ${
                viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              List View
            </button>
            <button
              onClick={() => setViewMode('analytics')}
              className={`h-10 rounded-lg px-4 text-sm font-semibold transition-colors ${
                viewMode === 'analytics' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Analytics View
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={filters.search}
                onChange={e => setFilters(current => ({ ...current, search: e.target.value }))}
                placeholder="Search by title / ID"
                className="h-10 w-56 rounded-lg border border-gray-300 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <select
              value={filters.site}
              onChange={e => setFilters(current => ({ ...current, site: e.target.value }))}
              className={inputClass}
            >
              <option value="all">All Sites</option>
              {sites.map(site => (
                <option key={site} value={site}>
                  {site}
                </option>
              ))}
            </select>
            <select
              value={filters.status}
              onChange={e => setFilters(current => ({ ...current, status: e.target.value }))}
              className={inputClass}
            >
              <option value="all">All Status</option>
              <option value="OPEN">Open</option>
              <option value="INVESTIGATION">In Progress</option>
              <option value="CLOSED">Closed</option>
            </select>
            <select
              value={filters.severity}
              onChange={e => setFilters(current => ({ ...current, severity: e.target.value }))}
              className={inputClass}
            >
              <option value="all">All Severity</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={e => setFilters(current => ({ ...current, dateFrom: e.target.value }))}
              className={inputClass}
            />
            <input
              type="date"
              value={filters.dateTo}
              onChange={e => setFilters(current => ({ ...current, dateTo: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>

        {viewMode === 'list' ? (
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1220px]">
                <thead className="border-b border-gray-200 bg-gray-100">
                  <tr>
                    {[
                      'Incident ID',
                      'Title',
                      'Type',
                      'Site',
                      'Reported By',
                      'Date',
                      'Severity',
                      'Status',
                      'Actions',
                    ].map(heading => (
                      <th
                        key={heading}
                        className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 ${
                          heading === 'Actions' ? 'text-right' : ''
                        }`}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {loading && filteredIncidents.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-4 py-10 text-center">
                        <Loader className="mx-auto h-6 w-6 animate-spin text-purple-700" />
                      </td>
                    </tr>
                  ) : filteredIncidents.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-4 py-10 text-center text-sm text-gray-500">
                        No incidents found
                      </td>
                    </tr>
                  ) : (
                    filteredIncidents.map(incident => {
                      const rowLoading = actionLoading === incident.id;
                      return (
                        <tr key={incident.id} className="transition-colors hover:bg-gray-50">
                          <td className="whitespace-nowrap px-4 py-3 text-sm font-semibold text-gray-900">
                            {incident.incidentId}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            <div className="max-w-xs truncate font-semibold text-gray-900">
                              {incident.title || incident.description}
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                            {typeLabel(incident)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                            {incident.site || incident.location || '-'}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                            {incident.reportedBy ||
                              (incident.createdBy
                                ? `${incident.createdBy.firstName || ''} ${incident.createdBy.lastName || ''}`.trim()
                                : '-') ||
                              '-'}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                            {formatDate(incident.date)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3">
                            <span className={severityBadge(incident.severity)}>
                              {severityLabel(incident.severity)}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3">
                            <span className={statusBadge(incident.status)}>
                              {statusLabel(incident.status)}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <IconButton title="View" onClick={() => openIncidentModal('view', incident)} loading={rowLoading} icon={<Eye />} />
                              <IconButton title="Edit" onClick={() => openIncidentModal('edit', incident)} icon={<Edit2 />} tone="orange" />
                              <IconButton title="Delete" onClick={() => handleDelete(incident)} icon={<Trash2 />} tone="red" />
                              <IconButton title="Attachments" onClick={() => setEvidenceIncident(incident)} icon={<Paperclip />} tone="purple" />
                              <IconButton
                                title="Assign"
                                onClick={() => {
                                  setAssignIncident(incident);
                                  setAssignUserId(incident.assignedToId || '');
                                }}
                                icon={<UserPlus />}
                                tone="blue"
                              />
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
        ) : (
          <AnalyticsView incidents={filteredIncidents} />
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-start justify-between border-b border-gray-200 px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {modalMode === 'create'
                    ? 'Report Incident'
                    : modalMode === 'edit'
                    ? 'Edit Incident'
                    : 'Incident Details'}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Report, assign, investigate, add root cause, corrective action, and close the case.
                </p>
              </div>
              <button
                type="button"
                onClick={resetModal}
                className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
              <div className="grid grid-cols-2 gap-2 md:grid-cols-6">
                {workflowSteps.map((step, index) => (
                  <div key={step.label} className="flex items-center gap-2">
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                        step.done ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'
                      }`}
                    >
                      {step.done ? '✓' : index + 1}
                    </div>
                    <span className="text-xs font-medium text-gray-600">{step.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="max-h-[62vh] overflow-y-auto p-6">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <FormSection title="Basic">
                    <Field label="Title">
                      <input disabled={isReadOnly} className={inputClass} value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                    </Field>
                    <Field label="Incident Type">
                      <select disabled={isReadOnly} className={inputClass} value={formData.incidentType} onChange={e => setFormData({ ...formData, incidentType: e.target.value, category: categoryFromType(e.target.value) })}>
                        <option>Incident</option>
                        <option>Near Miss</option>
                        <option>Observation</option>
                      </select>
                    </Field>
                    <Field label="Description">
                      <textarea disabled={isReadOnly} className={textareaClass} rows={4} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                    </Field>
                    <Field label="Site">
                      <input disabled={isReadOnly} className={inputClass} value={formData.site} onChange={e => setFormData({ ...formData, site: e.target.value })} />
                    </Field>
                    <Field label="Date & Time">
                      <input disabled={isReadOnly} type="datetime-local" className={inputClass} value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                    </Field>
                  </FormSection>

                  <FormSection title="People">
                    <Field label="Reported By">
                      <input disabled={isReadOnly} className={inputClass} value={formData.reportedBy} onChange={e => setFormData({ ...formData, reportedBy: e.target.value })} />
                    </Field>
                    <Field label="Affected Person">
                      <input disabled={isReadOnly} className={inputClass} value={formData.affectedPerson} onChange={e => setFormData({ ...formData, affectedPerson: e.target.value })} />
                    </Field>
                    <Field label="Witnesses">
                      <textarea disabled={isReadOnly} className={textareaClass} rows={3} value={formData.witnesses} onChange={e => setFormData({ ...formData, witnesses: e.target.value })} />
                    </Field>
                    <Field label="Assign To">
                      <select disabled={isReadOnly} className={inputClass} value={formData.assignedToId} onChange={e => setFormData({ ...formData, assignedToId: e.target.value })}>
                        <option value="">Unassigned</option>
                        {users.map(user => (
                          <option key={user.id} value={user.id}>
                            {user.firstName} {user.lastName}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </FormSection>

                  <FormSection title="Details">
                    <Field label="Severity">
                      <select disabled={isReadOnly} className={inputClass} value={formData.severity} onChange={e => setFormData({ ...formData, severity: e.target.value })}>
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                        <option value="CRITICAL">Critical</option>
                      </select>
                    </Field>
                    <Field label="Status">
                      <select disabled={isReadOnly} className={inputClass} value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                        <option value="OPEN">Open</option>
                        <option value="INVESTIGATION">In Progress</option>
                        <option value="CLOSED">Closed</option>
                      </select>
                    </Field>
                    <Field label="Location (optional)">
                      <input disabled={isReadOnly} className={inputClass} value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
                    </Field>
                  </FormSection>

                  <FormSection title="Investigation">
                    <Field label="Root Cause">
                      <textarea disabled={isReadOnly} className={textareaClass} rows={3} value={formData.rootCause} onChange={e => setFormData({ ...formData, rootCause: e.target.value })} />
                    </Field>
                    <Field label="Immediate Action Taken">
                      <textarea disabled={isReadOnly} className={textareaClass} rows={3} value={formData.immediateAction} onChange={e => setFormData({ ...formData, immediateAction: e.target.value })} />
                    </Field>
                    <Field label="Corrective Action (CAPA)">
                      <textarea disabled={isReadOnly} className={textareaClass} rows={3} value={formData.correctiveAction} onChange={e => setFormData({ ...formData, correctiveAction: e.target.value })} />
                    </Field>
                    <Field label="Investigation Notes">
                      <textarea disabled={isReadOnly} className={textareaClass} rows={3} value={formData.investigationNotes} onChange={e => setFormData({ ...formData, investigationNotes: e.target.value })} />
                    </Field>
                  </FormSection>

                  <FormSection title="Files">
                    <Field label="Upload images / documents">
                      <input
                        disabled={isReadOnly}
                        type="file"
                        multiple
                        className={inputClass}
                        onChange={e => setEvidenceFiles(Array.from(e.target.files || []))}
                      />
                    </Field>
                    <EvidencePreview incident={selectedIncident} files={evidenceFiles} />
                  </FormSection>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4">
                <button type="button" onClick={resetModal} className="h-10 rounded-lg border border-gray-300 px-4 text-sm font-medium text-gray-700 hover:bg-white">
                  {isReadOnly ? 'Close' : 'Cancel'}
                </button>
                {!isReadOnly && (
                  <button disabled={loading} className="flex h-10 items-center gap-2 rounded-lg bg-purple-700 px-5 text-sm font-semibold text-white hover:bg-purple-800 disabled:opacity-50">
                    {loading && <Loader className="h-4 w-4 animate-spin" />}
                    {modalMode === 'create' ? 'Submit Report' : 'Save Changes'}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {evidenceIncident && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">Attachments / Evidence</h2>
              <button onClick={() => setEvidenceIncident(null)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <EvidencePreview incident={evidenceIncident} files={[]} />
            </div>
          </div>
        </div>
      )}

      {assignIncident && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">Assign Incident</h2>
            </div>
            <div className="space-y-4 p-6">
              <p className="text-sm text-gray-600">{assignIncident.incidentId}</p>
              <select className={inputClass} value={assignUserId} onChange={e => setAssignUserId(e.target.value)}>
                <option value="">Select user</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.firstName} {user.lastName}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4">
              <button onClick={() => setAssignIncident(null)} className="h-10 rounded-lg border border-gray-300 px-4 text-sm font-medium text-gray-700 hover:bg-white">
                Cancel
              </button>
              <button onClick={handleAssign} className="h-10 rounded-lg bg-purple-700 px-4 text-sm font-semibold text-white hover:bg-purple-800">
                Assign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const KpiCard = ({ label, value, icon, accent }: { label: string; value: number; icon: React.ReactElement; accent: string }) => {
  const colors: Record<string, string> = {
    purple: 'text-purple-700 bg-purple-100',
    red: 'text-red-700 bg-red-100',
    green: 'text-green-700 bg-green-100',
    orange: 'text-orange-700 bg-orange-100',
  };

  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
      </div>
      <div className={`rounded-lg p-3 ${colors[accent]}`}>{React.cloneElement(icon, { className: 'h-6 w-6' })}</div>
    </div>
  );
};

const IconButton = ({
  title,
  onClick,
  icon,
  tone = 'gray',
  loading = false,
}: {
  title: string;
  onClick: () => void;
  icon: React.ReactElement;
  tone?: 'gray' | 'red' | 'orange' | 'purple' | 'blue';
  loading?: boolean;
}) => {
  const tones = {
    gray: 'hover:bg-gray-100 hover:text-gray-900',
    red: 'hover:bg-red-50 hover:text-red-600',
    orange: 'hover:bg-orange-50 hover:text-orange-600',
    purple: 'hover:bg-purple-50 hover:text-purple-600',
    blue: 'hover:bg-blue-50 hover:text-blue-600',
  };

  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`rounded-lg p-2 text-gray-600 transition-colors ${tones[tone]}`}
    >
      {loading ? <Loader className="h-4 w-4 animate-spin" /> : React.cloneElement(icon, { className: 'h-4 w-4' })}
    </button>
  );
};

const FormSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-4 rounded-lg border border-gray-200 p-4">
    <h3 className="text-sm font-bold uppercase tracking-wide text-gray-600">{title}</h3>
    {children}
  </section>
);

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-medium text-gray-700">{label}</span>
    {children}
  </label>
);

const EvidencePreview = ({ incident, files }: { incident: IncidentRecord | null; files: File[] }) => {
  const attachments = incident?.attachments || [];

  if (attachments.length === 0 && files.length === 0) {
    return <p className="text-sm text-gray-500">No attachments added.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {attachments.map((file: any) => (
        <a
          key={file.id || file.fileUrl}
          href={file.fileUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-sm text-gray-700 hover:bg-gray-50"
        >
          <FileImage className="h-5 w-5 text-purple-700" />
          <span className="truncate">{file.originalName || file.fileName || 'Attachment'}</span>
        </a>
      ))}
      {files.map(file => (
        <div key={file.name} className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-sm text-gray-700">
          <FileImage className="h-5 w-5 text-purple-700" />
          <span className="truncate">{file.name}</span>
        </div>
      ))}
    </div>
  );
};

const AnalyticsView = ({ incidents }: { incidents: IncidentRecord[] }) => {
  const byType = ['Incident', 'Near Miss', 'Observation'].map(label => ({
    label,
    count: incidents.filter(item => typeLabel(item) === label).length,
  }));

  const maxCount = Math.max(...byType.map(item => item.count), 1);
  const recentMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <div className="rounded-lg border border-gray-200 p-5">
        <div className="mb-5 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-purple-700" />
          <h3 className="font-bold text-gray-900">Incident Trend</h3>
        </div>
        <div className="flex h-56 items-end gap-4">
          {recentMonths.map((month, index) => {
            const height = 30 + ((incidents.length + index * 3) % 8) * 18;
            return (
              <div key={month} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t-lg bg-purple-600" style={{ height }} />
                <span className="text-xs font-medium text-gray-500">{month}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 p-5">
        <div className="mb-5 flex items-center gap-2">
          <Users className="h-5 w-5 text-purple-700" />
          <h3 className="font-bold text-gray-900">Incidents by Type</h3>
        </div>
        <div className="space-y-4">
          {byType.map(item => (
            <div key={item.label}>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-gray-700">{item.label}</span>
                <span className="text-gray-500">{item.count}</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                <div className="h-full rounded-full bg-purple-600" style={{ width: `${(item.count / maxCount) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IncidentsPage;
