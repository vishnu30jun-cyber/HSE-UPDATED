import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Select,
  MenuItem,
  Typography,
  Chip,
  Stack,
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  DialogActions,
  Paper,
} from '@mui/material';
import { Refresh, Save, Add, Cancel } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { capaAPI, userAPI, observationAPI, trainingAPI, hiraAPI, auditAPI } from '@services/api';
import type { CAPA, User } from '@types/index';

const statusOptions = ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CLOSED'] as const;

const getStatusColor = (status: string) => {
  switch (status) {
    case 'PENDING':
      return 'info';
    case 'IN_PROGRESS':
      return 'warning';
    case 'COMPLETED':
      return 'success';
    case 'CLOSED':
      return 'default';
    default:
      return 'default';
  }
};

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
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
            CAPA Management
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Corrective and Preventive Actions
          </Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Refresh />} onClick={fetchCapas} disabled={loading}>
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpenCreateDialog(true)}
          >
            New CAPA
          </Button>
        </Stack>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Paper
        sx={{
          borderRadius: 2,
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: 'bold' }}>CAPA ID</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Assigned To</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Due Date</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="center">
                  Progress
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="right">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {capas.map(capa => (
                <TableRow
                  key={capa.id}
                  hover
                  sx={{
                    '&:hover': {
                      backgroundColor: '#f9f9f9',
                    },
                  }}
                >
                  <TableCell>{capa.capaId}</TableCell>
                  <TableCell sx={{ fontWeight: 500 }}>{capa.title}</TableCell>
                  <TableCell>
                    {capa.assignedTo
                      ? `${capa.assignedTo.firstName} ${capa.assignedTo.lastName}`
                      : 'Unassigned'}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={statusMap[capa.id] || capa.status}
                      color={getStatusColor(statusMap[capa.id] || capa.status) as any}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {capa.dueDate ? new Date(capa.dueDate).toLocaleDateString() : '-'}
                  </TableCell>
                  <TableCell align="center">
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {capa.progressPercentage ?? 0}%
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-end">
                      <Select
                        value={statusMap[capa.id] || capa.status}
                        onChange={e => handleStatusChange(capa.id, e.target.value)}
                        size="small"
                        sx={{ minWidth: 120 }}
                      >
                        {statusOptions.map(status => (
                          <MenuItem key={status} value={status}>
                            {status}
                          </MenuItem>
                        ))}
                      </Select>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<Save />}
                        onClick={() => handleSaveStatus(capa)}
                      >
                        Save
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Paper>

      {/* Create CAPA Dialog */}
      <Dialog open={openCreateDialog} onClose={() => setOpenCreateDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Create New CAPA</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2}>
            <TextField
              label="Title"
              fullWidth
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Implement new safety procedures"
            />
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={3}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the corrective or preventive action..."
            />
            <TextField
              select
              label="Assign To"
              fullWidth
              value={formData.assignedToId}
              onChange={e => setFormData({ ...formData, assignedToId: e.target.value })}
            >
              {users.map(user => (
                <MenuItem key={user.id} value={user.id}>
                  {user.firstName} {user.lastName}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Due Date"
              type="date"
              fullWidth
              value={formData.dueDate}
              onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
              InputLabelProps={{ shrink: true }}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setOpenCreateDialog(false)}
            startIcon={<Cancel />}
          >
            Cancel
          </Button>
          <Button
            onClick={handleCreateCAPAsubmit}
            variant="contained"
            startIcon={<Save />}
            disabled={loading}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};


const ObservationPage: React.FC = () => {
  const [observations, setObservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [formData, setFormData] = useState({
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

  const handleCreateSubmit = async () => {
    if (!formData.type || !formData.description || !formData.location) {
      enqueueSnackbar('Please fill all required fields', { variant: 'warning' });
      return;
    }

    try {
      setLoading(true);
      await observationAPI.create(formData);
      enqueueSnackbar('Observation created successfully', { variant: 'success' });
      setOpenCreateDialog(false);
      setFormData({ type: '', description: '', location: '', severity: 'LOW' });
      fetchObservations();
    } catch (err: any) {
      enqueueSnackbar(err.response?.data?.message || 'Unable to create observation', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'UA': return 'error'; // Unsafe Acts - Red
      case 'UC': return 'warning'; // Unsafe Conditions - Orange
      case 'SA': return 'success'; // Safe Acts - Green
      default: return 'default';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'UA': return 'Unsafe Act';
      case 'UC': return 'Unsafe Condition';
      case 'SA': return 'Safe Act';
      default: return type;
    }
  };

  if (loading && observations.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          Observations
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Track unsafe acts, unsafe conditions, and safe acts
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Refresh />} onClick={fetchObservations} disabled={loading}>
            Refresh
          </Button>
          <Button variant="contained" startIcon={<Add />} onClick={() => setOpenCreateDialog(true)}>
            New Observation
          </Button>
        </Stack>
      </Box>

      <Paper sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: 'bold' }}>Obs ID</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Location</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Description</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Severity</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {observations.map(obs => (
                <TableRow key={obs.id} hover sx={{ '&:hover': { backgroundColor: '#f9f9f9' } }}>
                  <TableCell sx={{ fontWeight: 500 }}>{obs.observationId}</TableCell>
                  <TableCell>
                    <Chip label={getTypeLabel(obs.type)} color={getTypeColor(obs.type) as any} size="small" />
                  </TableCell>
                  <TableCell>{obs.location}</TableCell>
                  <TableCell sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {obs.description}
                  </TableCell>
                  <TableCell>
                    <Chip label={obs.severity} size="small" />
                  </TableCell>
                  <TableCell>
                    <Chip label={obs.status} color={(obs.status === 'CLOSED' ? 'success' : obs.status === 'OPEN' ? 'error' : 'warning') as any} size="small" />
                  </TableCell>
                  <TableCell>{new Date(obs.createdAt).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Paper>

      <Dialog open={openCreateDialog} onClose={() => setOpenCreateDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Record New Observation</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2}>
            <TextField
              select
              label="Type"
              fullWidth
              value={formData.type}
              onChange={e => setFormData({ ...formData, type: e.target.value })}
            >
              <MenuItem value="UA">Unsafe Act</MenuItem>
              <MenuItem value="UC">Unsafe Condition</MenuItem>
              <MenuItem value="SA">Safe Act</MenuItem>
            </TextField>
            <TextField
              label="Location"
              fullWidth
              value={formData.location}
              onChange={e => setFormData({ ...formData, location: e.target.value })}
              placeholder="Where was the observation made?"
            />
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={3}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the observation..."
            />
            <TextField
              select
              label="Severity"
              fullWidth
              value={formData.severity}
              onChange={e => setFormData({ ...formData, severity: e.target.value })}
            >
              <MenuItem value="LOW">Low</MenuItem>
              <MenuItem value="MEDIUM">Medium</MenuItem>
              <MenuItem value="HIGH">High</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreateDialog(false)} startIcon={<Cancel />}>
            Cancel
          </Button>
          <Button onClick={handleCreateSubmit} variant="contained" startIcon={<Save />} disabled={loading}>
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

const TrainingPage: React.FC = () => {
  const [trainings, setTrainings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    location: '',
    trainer: '',
    category: '',
  });
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchTrainings();
    fetchUsers();
  }, []);

  const fetchTrainings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await trainingAPI.getAll(1, 20);
      setTrainings(response.data.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Unable to load trainings');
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
    if (!formData.title || !formData.startDate || !formData.endDate) {
      enqueueSnackbar('Please fill all required fields', { variant: 'warning' });
      return;
    }

    try {
      setLoading(true);
      await trainingAPI.create({
        ...formData,
        startDate: new Date(formData.startDate),
        endDate: new Date(formData.endDate),
      });
      enqueueSnackbar('Training created successfully', { variant: 'success' });
      setOpenCreateDialog(false);
      setFormData({
        title: '',
        description: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        location: '',
        trainer: '',
        category: '',
      });
      fetchTrainings();
    } catch (err: any) {
      enqueueSnackbar(err.response?.data?.message || 'Unable to create training', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (loading && trainings.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          Training Management
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Employee training programs and compliance tracking
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Refresh />} onClick={fetchTrainings} disabled={loading}>
            Refresh
          </Button>
          <Button variant="contained" startIcon={<Add />} onClick={() => setOpenCreateDialog(true)}>
            New Training
          </Button>
        </Stack>
      </Box>

      <Paper sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: 'bold' }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Location</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Start Date</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>End Date</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {trainings.map(training => (
                <TableRow key={training.id} hover sx={{ '&:hover': { backgroundColor: '#f9f9f9' } }}>
                  <TableCell sx={{ fontWeight: 500 }}>{training.title}</TableCell>
                  <TableCell>{training.category || '-'}</TableCell>
                  <TableCell>{training.location}</TableCell>
                  <TableCell>{new Date(training.startDate).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(training.endDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Chip
                      label={training.status}
                      color={
                        training.status === 'COMPLETED'
                          ? 'success'
                          : training.status === 'IN_PROGRESS'
                          ? 'warning'
                          : 'info'
                      }
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Paper>

      <Dialog open={openCreateDialog} onClose={() => setOpenCreateDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Create New Training</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2}>
            <TextField
              label="Title"
              fullWidth
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Safety Induction Training"
            />
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={2}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
            <TextField
              label="Category"
              fullWidth
              value={formData.category}
              onChange={e => setFormData({ ...formData, category: e.target.value })}
            />
            <TextField
              label="Start Date"
              type="date"
              fullWidth
              value={formData.startDate}
              onChange={e => setFormData({ ...formData, startDate: e.target.value })}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="End Date"
              type="date"
              fullWidth
              value={formData.endDate}
              onChange={e => setFormData({ ...formData, endDate: e.target.value })}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="Location"
              fullWidth
              value={formData.location}
              onChange={e => setFormData({ ...formData, location: e.target.value })}
            />
            <TextField
              label="Trainer"
              fullWidth
              value={formData.trainer}
              onChange={e => setFormData({ ...formData, trainer: e.target.value })}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreateDialog(false)} startIcon={<Cancel />}>
            Cancel
          </Button>
          <Button onClick={handleCreateSubmit} variant="contained" startIcon={<Save />} disabled={loading}>
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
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

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'HIGH':
        return 'error';
      case 'MEDIUM':
        return 'warning';
      case 'LOW':
        return 'success';
      default:
        return 'default';
    }
  };

  if (loading && hiras.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          Risk Assessments (HIRA)
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Hazard Identification and Risk Assessment records
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Refresh />} onClick={fetchHIRAs} disabled={loading}>
            Refresh
          </Button>
          <Button variant="contained" startIcon={<Add />} onClick={() => setOpenCreateDialog(true)}>
            New Assessment
          </Button>
        </Stack>
      </Box>

      <Paper sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: 'bold' }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Department</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Hazards</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Risk Level</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {hiras.map(hira => (
                <TableRow key={hira.id} hover sx={{ '&:hover': { backgroundColor: '#f9f9f9' } }}>
                  <TableCell sx={{ fontWeight: 500 }}>{hira.title}</TableCell>
                  <TableCell>{hira.department || '-'}</TableCell>
                  <TableCell>{hira.hazards || '-'}</TableCell>
                  <TableCell>
                    <Chip label={hira.riskLevel} color={getRiskColor(hira.riskLevel)} size="small" />
                  </TableCell>
                  <TableCell>{new Date(hira.date).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Paper>

      <Dialog open={openCreateDialog} onClose={() => setOpenCreateDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Create Risk Assessment</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2}>
            <TextField
              label="Title"
              fullWidth
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Chemical Hazard Assessment"
            />
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={2}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
            <TextField
              label="Department"
              fullWidth
              value={formData.department}
              onChange={e => setFormData({ ...formData, department: e.target.value })}
            />
            <TextField
              label="Hazards Identified"
              fullWidth
              multiline
              rows={2}
              value={formData.hazards}
              onChange={e => setFormData({ ...formData, hazards: e.target.value })}
            />
            <TextField
              select
              label="Risk Level"
              fullWidth
              value={formData.riskLevel}
              onChange={e => setFormData({ ...formData, riskLevel: e.target.value })}
            >
              <MenuItem value="LOW">Low</MenuItem>
              <MenuItem value="MEDIUM">Medium</MenuItem>
              <MenuItem value="HIGH">High</MenuItem>
            </TextField>
            <TextField
              label="Mitigation Measures"
              fullWidth
              multiline
              rows={2}
              value={formData.mitigation}
              onChange={e => setFormData({ ...formData, mitigation: e.target.value })}
            />
            <TextField
              label="Date"
              type="date"
              fullWidth
              value={formData.date}
              onChange={e => setFormData({ ...formData, date: e.target.value })}
              InputLabelProps={{ shrink: true }}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreateDialog(false)} startIcon={<Cancel />}>
            Cancel
          </Button>
          <Button onClick={handleCreateSubmit} variant="contained" startIcon={<Save />} disabled={loading}>
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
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
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          Audit Management
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Internal audit planning and non-conformance tracking
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Refresh />} onClick={fetchAudits} disabled={loading}>
            Refresh
          </Button>
          <Button variant="contained" startIcon={<Add />} onClick={() => setOpenCreateDialog(true)}>
            New Audit
          </Button>
        </Stack>
      </Box>

      <Paper sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: 'bold' }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Department</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Audit Date</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Audited By</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {audits.map(audit => (
                <TableRow key={audit.id} hover sx={{ '&:hover': { backgroundColor: '#f9f9f9' } }}>
                  <TableCell sx={{ fontWeight: 500 }}>{audit.title}</TableCell>
                  <TableCell>{audit.department || '-'}</TableCell>
                  <TableCell>{new Date(audit.auditDate).toLocaleDateString()}</TableCell>
                  <TableCell>{audit.auditedBy || '-'}</TableCell>
                  <TableCell>
                    <Chip
                      label={audit.status || 'PENDING'}
                      color={
                        audit.status === 'COMPLETED'
                          ? 'success'
                          : audit.status === 'IN_PROGRESS'
                          ? 'warning'
                          : 'info'
                      }
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Paper>

      <Dialog open={openCreateDialog} onClose={() => setOpenCreateDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Create New Audit</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2}>
            <TextField
              label="Title"
              fullWidth
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Q4 2024 Safety Audit"
            />
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={2}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
            <TextField
              label="Department"
              fullWidth
              value={formData.department}
              onChange={e => setFormData({ ...formData, department: e.target.value })}
            />
            <TextField
              label="Audit Date"
              type="date"
              fullWidth
              value={formData.auditDate}
              onChange={e => setFormData({ ...formData, auditDate: e.target.value })}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              select
              label="Audited By"
              fullWidth
              value={formData.auditedBy}
              onChange={e => setFormData({ ...formData, auditedBy: e.target.value })}
            >
              <MenuItem value="">Select User</MenuItem>
              {users.map(user => (
                <MenuItem key={user.id} value={user.id}>
                  {user.name}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreateDialog(false)} startIcon={<Cancel />}>
            Cancel
          </Button>
          <Button onClick={handleCreateSubmit} variant="contained" startIcon={<Save />} disabled={loading}>
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export { CAPAPage, ObservationPage, TrainingPage, HIRAPage, AuditPage };
