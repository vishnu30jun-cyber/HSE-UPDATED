import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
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
} from "recharts";
import { dashboardAPI } from "@services/api";
import type { DashboardKPIs } from "../types";

const DashboardPage: React.FC = () => {
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null);
  const [incidentStats, setIncidentStats] = useState<any>(null);
  const [capaStats, setCAPAStats] = useState<any>(null);
  const [trendData, setTrendData] = useState<any>(null);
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
        setCAPAStats(
          (kpisRes.data.capaStatusData || []).map((item: any) => ({
            status: item.status,
            count: Number(item.count),
          })),
        );

        // Mock trend data - in production this would come from API
        setTrendData([
          { month: "Jan", incidents: 4 },
          { month: "Feb", incidents: 3 },
          { month: "Mar", incidents: 5 },
          { month: "Apr", incidents: 2 },
          { month: "May", incidents: 3 },
          { month: "Jun", incidents: 2 },
        ]);

        setError(null);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[500px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
        {error}
      </div>
    );
  }

  // Mock recent incidents for demo
  const recentIncidents = [
    {
      id: 1,
      title: "Minor Cut on Hand",
      date: "2024-04-20",
      status: "Open",
      severity: "Low",
    },
    {
      id: 2,
      title: "Spill in Storage",
      date: "2024-04-19",
      status: "In Progress",
      severity: "Medium",
    },
    {
      id: 3,
      title: "Near Miss - Tool Drop",
      date: "2024-04-18",
      status: "Closed",
      severity: "Low",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-base text-gray-600 mt-2">Health, Safety & Environment Overview</p>
          </div>

          {/* KPI ROW 1: COLORED CARDS WITH ICONS */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            {/* TRIFR Card */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-gradient-to-br from-purple-50 via-purple-50 to-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs font-semibold text-purple-600 uppercase tracking-wider">TRIFR</p>
                </div>
                <svg className="w-6 h-6 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{(kpis?.incidents.total || 0).toFixed(2)}</p>
              <p className="text-sm text-gray-600">Total Recordable Incident Rate</p>
            </motion.div>

            {/* Safe Hours Card */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-gradient-to-br from-green-50 via-green-50 to-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wider">Safe Hours</p>
                </div>
                <svg className="w-6 h-6 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">12,450</p>
              <p className="text-sm text-gray-600">Hours without incident</p>
            </motion.div>

            {/* Open Incidents Card */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-gradient-to-br from-orange-50 via-orange-50 to-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs font-semibold text-orange-600 uppercase tracking-wider">Open Incidents</p>
                </div>
                <svg className="w-6 h-6 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{kpis?.incidents.open || 0}</p>
              <p className="text-sm text-gray-600">{kpis?.incidents.closed || 0} Closed</p>
            </motion.div>

            {/* Total Manpower Card */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-gradient-to-br from-blue-50 via-blue-50 to-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Total Manpower</p>
                </div>
                <svg className="w-6 h-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM6 20h12a6 6 0 00-6-6 6 6 0 00-6 6z" />
                </svg>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">245</p>
              <p className="text-sm text-gray-600">Active workforce</p>
            </motion.div>
          </motion.div>

          {/* KPI ROW 2: WHITE CARDS */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                  delayChildren: 0.32,
                },
              },
            }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Severity Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-3 mb-1">{(((kpis?.incidents.total || 1) / (kpis?.trainings.total || 1)) * 100).toFixed(1)}%</p>
              <p className="text-sm text-gray-600">Per 1000 employees</p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Open Observations</p>
              <p className="text-3xl font-bold text-gray-900 mt-3 mb-1">{kpis?.observations.open || 0}</p>
              <p className="text-sm text-gray-600">{kpis?.observations.total || 0} Total</p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Avg Audit Score</p>
              <p className="text-3xl font-bold text-gray-900 mt-3 mb-1">82.5%</p>
              <p className="text-sm text-gray-600">Last 3 months</p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Training Completion</p>
              <p className="text-3xl font-bold text-gray-900 mt-3 mb-1">{kpis?.trainings.compliance || 0}%</p>
              <p className="text-sm text-gray-600">{kpis?.trainings.completed || 0}/{kpis?.trainings.total || 0}</p>
            </motion.div>
          </motion.div>

          {/* CHART SECTION: 2 COLUMN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Line Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.64 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Incident Trend</h3>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={trendData || []}>
                  <CartesianGrid strokeDasharray="0" stroke="#e5e7eb" vertical={false} />
                  <XAxis dataKey="month" stroke="#9ca3af" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: 8,
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                    }}
                  />
                  <Line type="monotone" dataKey="incidents" stroke="#8b5cf6" dot={false} strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Pie Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.72 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Incidents by Type</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={capaStats || []}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ status, count }) => `${status} (${count})`}
                    outerRadius={85}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {(capaStats || []).map((_: any, index: number) => {
                      const pastelColors = ["#8b5cf6", "#10b981", "#f97316", "#3b82f6", "#ec4899"];
                      return <Cell key={`cell-${index}`} fill={pastelColors[index % pastelColors.length]} />;
                    })}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: 8,
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* BAR CHART: FULL WIDTH */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 mb-8"
          >
            <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Incidents by Category</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={incidentStats || []} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
                <CartesianGrid strokeDasharray="0" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} stroke="#9ca3af" style={{ fontSize: "12px" }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: 8,
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                  }}
                />
                <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* RECENT INCIDENTS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.88 }}
            className="bg-white rounded-xl p-6 shadow-md"
          >
            <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Recent Incidents</h3>
            <div className="space-y-3">
              {recentIncidents.map((incident) => (
                <motion.div
                  key={incident.id}
                  whileHover={{ backgroundColor: "#f3f4f6", transition: { duration: 0.2 } }}
                  className="rounded-lg p-4 border border-gray-100 cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{incident.title}</p>
                      <p className="text-xs text-gray-500 mt-1">{incident.date}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      {incident.severity === "Low" && (
                        <span className="px-3 py-1 rounded-lg text-xs font-medium bg-green-100 text-green-700">Low</span>
                      )}
                      {incident.severity === "Medium" && (
                        <span className="px-3 py-1 rounded-lg text-xs font-medium bg-yellow-100 text-yellow-700">Medium</span>
                      )}
                      {incident.severity === "High" && (
                        <span className="px-3 py-1 rounded-lg text-xs font-medium bg-red-100 text-red-700">High</span>
                      )}
                      {incident.status === "Open" && (
                        <span className="px-3 py-1 rounded-lg text-xs font-medium bg-blue-100 text-blue-700">Open</span>
                      )}
                      {incident.status === "In Progress" && (
                        <span className="px-3 py-1 rounded-lg text-xs font-medium bg-purple-100 text-purple-700">In Progress</span>
                      )}
                      {incident.status === "Closed" && (
                        <span className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-700">Closed</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;
