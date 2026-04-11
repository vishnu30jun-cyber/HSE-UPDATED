import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Paper,
  Stack,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import {
  WarningAmber,
  BuildCircle,
  School,
  RemoveRedEye,
} from '@mui/icons-material';
import { dashboardAPI } from '@services/api';
import type { DashboardKPIs } from '@types/index';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#ff9999'];

interface KPICardProps {
  title: string;
  value: number;
  subtitle?: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

const KPICard: React.FC<KPICardProps> = ({ title, value, subtitle, icon, color, bgColor }) => (
  <Card
    sx={{
      height: '100%',
      background: `linear-gradient(135deg, ${bgColor} 0%, rgba(255,255,255,0.1) 100%)`,
      border: 'none',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      transition: 'all 0.3s ease',
      '&:hover': {
        boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
        transform: 'translateY(-4px)',
      },
    }}
  >
    <CardContent>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
        <Box>
          <Typography variant="subtitle2" color="textSecondary" sx={{ fontWeight: 500, mb: 1 }}>
            {title}
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 'bold', color }}>
            {value}
          </Typography>
        </Box>
        <Box sx={{ color, opacity: 0.8 }}>{icon}</Box>
      </Stack>
      {subtitle && (
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
          {subtitle}
        </Typography>
      )}
    </CardContent>
  </Card>
);

const DashboardPage: React.FC = () => {
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null);
  const [incidentStats, setIncidentStats] = useState<any>(null);
  const [capaStats, setCAPAStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [kpisRes, incidentsRes] = await Promise.all([
          dashboardAPI.getKPIs(),
          dashboardAPI.getIncidentStats(),
        ]);

        setKpis(kpisRes.data.kpis);
        setIncidentStats(incidentsRes.data.byCategory);
        setCAPAStats((kpisRes.data.capaStatusData || []).map((item: any) => ({
          status: item.status,
          count: Number(item.count),
        })));
        setError(null);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="500px">
        <CircularProgress size={48} />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          Dashboard
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Health, Safety & Environment Overview
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Total Incidents"
            value={kpis?.incidents.total || 0}
            subtitle={`${kpis?.incidents.open || 0} Open • ${kpis?.incidents.closed || 0} Closed`}
            icon={<WarningAmber sx={{ fontSize: 28 }} />}
            color="#ff6b6b"
            bgColor="#ffe0e0"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Open CAPAs"
            value={kpis?.capas.open || 0}
            subtitle={`${kpis?.capas.openPercentage || 0}% of ${kpis?.capas.total || 0}`}
            icon={<BuildCircle sx={{ fontSize: 28 }} />}
            color="#ffa500"
            bgColor="#ffe8cc"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Training Compliance"
            value={kpis?.trainings.compliance || 0}
            subtitle={`${kpis?.trainings.completed || 0} / ${kpis?.trainings.total || 0} Done`}
            icon={<School sx={{ fontSize: 28 }} />}
            color="#4caf50"
            bgColor="#e8f5e9"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Open Observations"
            value={kpis?.observations.open || 0}
            subtitle={`${kpis?.observations.total || 0} Total`}
            icon={<RemoveRedEye sx={{ fontSize: 28 }} />}
            color="#2196f3"
            bgColor="#e3f2fd"
          />
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
              Incidents by Category
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                data={incidentStats || []}
                margin={{ top: 20, right: 30, left: 0, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #ccc',
                    borderRadius: 8,
                  }}
                />
                <Bar dataKey="count" fill="#8884d8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
              CAPA Status Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={capaStats || []}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ status, count }) => `${status} (${count})`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {(capaStats || []).map((_: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #ccc',
                    borderRadius: 8,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
