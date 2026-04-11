import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  CircularProgress,
  Chip,
  Stack,
  Paper,
  Typography,
  Grid,
  DialogActions,
} from '@mui/material';
import { Add, Refresh, Cancel, Save } from '@mui/icons-material';
import { incidentAPI } from '@services/api';
import type { Incident } from '@types/index';
import { useSnackbar } from 'notistack';

const severityOptions = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const;
const statusOptions = ['OPEN', 'INVESTIGATION', 'CLOSED'] as const;
const categoryOptions = ['NEAR_MISS', 'ACCIDENT', 'HAZARD', 'INJURY', 'OTHER'] as const;

const getSeverityColor = (severity?: string) => {
  switch (severity) {
    case 'CRITICAL':
      return 'error';
    case 'HIGH':
      return 'warning';
    case 'MEDIUM':
      return 'info';
    case 'LOW':
      return 'success';
    default:
      return 'default';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'OPEN':
      return 'error';
    case 'INVESTIGATION':
      return 'warning';
    case 'CLOSED':
      return 'success';
    default:
      return 'default';
  }
};

const IncidentsPage: React.FC = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    statusFilter: '',
    categoryFilter: '',
  });
  const [formData, setFormData] = useState({
    category: '',
    date: new Date().toISOString().split('T')[0],
    location: '',
    description: '',
    severity: 'MEDIUM',
  });
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchIncidents();
  }, [filters]);

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      const response = await incidentAPI.getAll(1, 20, {
        status: filters.statusFilter || undefined,
        category: filters.categoryFilter || undefined,
      });
      setIncidents(response.data.data);
    } catch (error: any) {
      enqueueSnackbar('Failed to load incidents', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category || !formData.location || !formData.description) {
      enqueueSnackbar('Please fill all required fields', { variant: 'warning' });
      return;
    }

    try {
      setLoading(true);
      await incidentAPI.create({
        ...formData,
        date: new Date(formData.date),
      });
      enqueueSnackbar('Incident created successfully', { variant: 'success' });
      setOpen(false);
      setFormData({
        category: '',
        date: new Date().toISOString().split('T')[0],
        location: '',
        description: '',
        severity: 'MEDIUM',
      });
      fetchIncidents();
    } catch (error: any) {
      enqueueSnackbar('Failed to create incident', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (loading && incidents.length === 0) {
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
          Incidents
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Track and manage health and safety incidents
        </Typography>
      </Box>

      {/* Filter Section */}
      <Paper
        sx={{
          p: 2.5,
          mb: 3,
          borderRadius: 2,
          backgroundColor: '#f9f9f9',
          border: '1px solid #e0e0e0',
        }}
      >
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              label="Status"
              fullWidth
              size="small"
              value={filters.statusFilter}
              onChange={e => setFilters({ ...filters, statusFilter: e.target.value })}
            >
              <MenuItem value="">All Status</MenuItem>
              {statusOptions.map(status => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              label="Category"
              fullWidth
              size="small"
              value={filters.categoryFilter}
              onChange={e => setFilters({ ...filters, categoryFilter: e.target.value })}
            >
              <MenuItem value="">All Categories</MenuItem>
              {categoryOptions.map(category => (
                <MenuItem key={category} value={category}>
                  {category.replace('_', ' ')}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<Refresh />}
              onClick={fetchIncidents}
              disabled={loading}
            >
              Refresh
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              variant="contained"
              fullWidth
              startIcon={<Add />}
              onClick={() => setOpen(true)}
            >
              New Incident
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Incidents Table */}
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
                <TableCell sx={{ fontWeight: 'bold' }}>Incident ID</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Location</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Severity</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {incidents.map(incident => (
                <TableRow
                  key={incident.id}
                  hover
                  sx={{
                    '&:hover': {
                      backgroundColor: '#f9f9f9',
                    },
                  }}
                >
                  <TableCell sx={{ fontWeight: 500 }}>{incident.incidentId}</TableCell>
                  <TableCell>{incident.category.replace('_', ' ')}</TableCell>
                  <TableCell>{incident.location}</TableCell>
                  <TableCell>
                    <Chip label={incident.status} color={getStatusColor(incident.status) as any} size="small" />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={incident.severity}
                      color={getSeverityColor(incident.severity) as any}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{new Date(incident.date).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Paper>

      {/* Create Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Create New Incident</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack component="form" spacing={2}>
            <TextField
              select
              label="Category"
              fullWidth
              value={formData.category}
              onChange={e => setFormData({ ...formData, category: e.target.value })}
            >
              {categoryOptions.map(category => (
                <MenuItem key={category} value={category}>
                  {category.replace('_', ' ')}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Date"
              type="date"
              fullWidth
              value={formData.date}
              onChange={e => setFormData({ ...formData, date: e.target.value })}
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              label="Location"
              fullWidth
              value={formData.location}
              onChange={e => setFormData({ ...formData, location: e.target.value })}
              placeholder="Where did the incident occur?"
            />

            <TextField
              label="Description"
              fullWidth
              multiline
              rows={4}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what happened..."
            />

            <TextField
              select
              label="Severity"
              fullWidth
              value={formData.severity}
              onChange={e => setFormData({ ...formData, severity: e.target.value })}
            >
              {severityOptions.map(sev => (
                <MenuItem key={sev} value={sev}>
                  {sev}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setOpen(false)}
            startIcon={<Cancel />}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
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

export default IncidentsPage;
