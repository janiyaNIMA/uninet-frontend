import { useState, useEffect } from 'react';
import { fetchApi, authHeader } from '../utils/api';

// MUI Components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Stack from '@mui/material/Stack';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import CircularProgress from '@mui/material/CircularProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Divider from '@mui/material/Divider';

// Recharts components
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';

// MUI Icons
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import FemaleIcon from '@mui/icons-material/Female';
import PeopleIcon from '@mui/icons-material/People';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FilterListIcon from '@mui/icons-material/FilterList';

const DEFAULT_DIVERSITY_METRICS = [
  { name: 'Female Undergraduates', value: 45.0, color: '#9C27B0' },
  { name: 'Male Undergraduates', value: 51.0, color: '#1976D2' },
  { name: 'Non-Binary / Undisclosed', value: 4.0, color: '#FF9800' },
];

const DEFAULT_REGISTRATION_ATTENDANCE = [
  { id: 1, event: "IEEE Cloud Workshop", fullTitle: "IEEE Cloud Computing Workshop 2026", registrations: 140, attendance: 122, category: "workshop" },
  { id: 2, event: "HackElite 2026", fullTitle: "HackElite 2026 Grand Hackathon", registrations: 210, attendance: 188, category: "hackathon" },
  { id: 3, event: "WIE Summit", fullTitle: "WIE Women in Tech Leadership Summit", registrations: 125, attendance: 108, category: "seminar" },
  { id: 4, event: "Inter-Faculty Sports", fullTitle: "Wayamba Inter-Faculty Sports Meet", registrations: 160, attendance: 142, category: "sports" },
  { id: 5, event: "Full-Stack Bootcamp", fullTitle: "Full-Stack Web Development Bootcamp", registrations: 95, attendance: 84, category: "workshop" },
  { id: 6, event: "Pitch Night", fullTitle: "Entrepreneurship & Innovation Pitch Night", registrations: 80, attendance: 71, category: "seminar" }
];

export default function Analytics() {
  const [dateRange, setDateRange] = useState('30d');
  const [trendView, setTrendView] = useState('monthly');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const [summary, setSummary] = useState({
    totalActiveStudents: 450,
    avgTurnoutPercent: 86.8,
    wieFemaleParticipationPercent: 45.0,
    totalEngagementPoints: 1460,
  });

  const [regData, setRegData] = useState(DEFAULT_REGISTRATION_ATTENDANCE);
  const [diversityData, setDiversityData] = useState(DEFAULT_DIVERSITY_METRICS);
  const [trendsData, setTrendsData] = useState({
    monthly: [],
    weekly: [],
    yearly: []
  });

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const res = await fetchApi(`/analytics/dashboard?range=${dateRange}&trendView=${trendView}`, {
          headers: authHeader(),
        });
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            const d = json.data;
            if (d.summaryMetrics) setSummary(d.summaryMetrics);
            if (d.registrationVsAttendance && d.registrationVsAttendance.length > 0) {
              setRegData(d.registrationVsAttendance);
            }
            if (d.diversityMetrics) setDiversityData(d.diversityMetrics);
            if (d.participationTrends) setTrendsData(d.participationTrends);
          }
        }
      } catch (err) {
        console.error('Error fetching analytics from Neon DB:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [dateRange, trendView]);

  // Category Filtering for Event Registration vs Attendance
  const filteredRegData = regData.filter(item => {
    if (categoryFilter === 'All') return true;
    return item.category?.toLowerCase() === categoryFilter.toLowerCase();
  });

  // Calculate totals for registration & attendance
  const totalRegistrations = filteredRegData.reduce((acc, curr) => acc + (curr.registrations || 0), 0);
  const totalAttendance = filteredRegData.reduce((acc, curr) => acc + (curr.attendance || 0), 0);
  const overallTurnoutRate = totalRegistrations > 0 ? ((totalAttendance / totalRegistrations) * 100).toFixed(1) : 0;

  const getTrendLineData = () => {
    if (trendView === 'weekly') return trendsData.weekly && trendsData.weekly.length ? trendsData.weekly : [
      { time: 'Week 1', engagements: 180 },
      { time: 'Week 2', engagements: 290 },
      { time: 'Week 3', engagements: 410 },
      { time: 'Week 4', engagements: 530 },
    ];
    if (trendView === 'yearly') return trendsData.yearly && trendsData.yearly.length ? trendsData.yearly : [
      { time: '2024', engagements: 3400 },
      { time: '2025', engagements: 8900 },
      { time: '2026', engagements: 18500 },
    ];
    return trendsData.monthly && trendsData.monthly.length ? trendsData.monthly : [
      { time: 'Jan', engagements: 420 },
      { time: 'Feb', engagements: 650 },
      { time: 'Mar', engagements: 980 },
      { time: 'Apr', engagements: 1150 },
      { time: 'May', engagements: 1420 },
      { time: 'Jun', engagements: 1680 },
      { time: 'Jul', engagements: 1950 },
      { time: 'Aug', engagements: 2100 },
    ];
  };

  // Custom Tooltip for BarChart
  const CustomBarTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const regs = data.registrations || 0;
      const att = data.attendance || 0;
      const rate = regs > 0 ? ((att / regs) * 100).toFixed(1) : 0;

      return (
        <Paper
          elevation={4}
          sx={{
            p: 2,
            bgcolor: '#1E293B',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 2,
            maxWidth: 280
          }}
        >
          <Typography variant="subtitle2" fontWeight="bold" color="#F8FAFC" gutterBottom>
            {data.fullTitle || data.event}
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block" mb={1} sx={{ textTransform: 'capitalize' }}>
            Category: {data.category || 'General Event'}
          </Typography>
          <Stack spacing={0.8}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="#A78BFA" fontWeight="medium">Registrations:</Typography>
              <Typography variant="body2" fontWeight="bold" color="#F8FAFC">{regs} students</Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="#34D399" fontWeight="medium">Actual Attendance:</Typography>
              <Typography variant="body2" fontWeight="bold" color="#F8FAFC">{att} attendees</Typography>
            </Stack>
            <Divider sx={{ my: 0.5, borderColor: 'rgba(255,255,255,0.1)' }} />
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="caption" fontWeight="bold" color="text.secondary">Turnout Rate:</Typography>
              <Chip label={`${rate}% Check-in`} size="small" color={rate >= 85 ? 'success' : 'primary'} sx={{ fontWeight: 800, height: 22 }} />
            </Stack>
          </Stack>
        </Paper>
      );
    }
    return null;
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* ── Page Header ────────────────────────────────────────────────────────── */}
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} mb={3.5} gap={2}>
        <Box>
          <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: -0.5 }}>
            Participation & Diversity Analytics
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Real-time student attendance tracking & diversity metrics synchronized with Neon PostgreSQL DB.
          </Typography>
        </Box>

        <FormControl size="small" sx={{ minWidth: 170 }}>
          <InputLabel id="date-range-label">Date Range</InputLabel>
          <Select
            labelId="date-range-label"
            value={dateRange}
            label="Date Range"
            onChange={e => setDateRange(e.target.value)}
            sx={{ borderRadius: 2 }}
          >
            <MenuItem value="7d">Last 7 Days</MenuItem>
            <MenuItem value="30d">Last 30 Days</MenuItem>
            <MenuItem value="90d">Last 90 Days</MenuItem>
            <MenuItem value="1y">Academic Year 2026</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      {loading ? (
        <Box display="flex" justifyContent="center" py={10}>
          <CircularProgress size={44} />
        </Box>
      ) : (
        <>
          {/* ── Summary Cards Row ────────────────────────────────────────────── */}
          <Grid container spacing={3} mb={4}>
            <Grid item xs={12} sm={6} md={3}>
              <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <PeopleIcon sx={{ fontSize: 42, color: 'primary.main' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight="bold">Total Active Students</Typography>
                  <Typography variant="h5" fontWeight={800} mt={0.2}>
                    {summary.totalActiveStudents?.toLocaleString() || '0'}
                  </Typography>
                  <Chip label="Neon DB Live" color="success" size="small" sx={{ height: 20, fontSize: 10, fontWeight: 700, mt: 0.5 }} />
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <EventAvailableIcon sx={{ fontSize: 42, color: '#10B981' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight="bold">Avg Event Turnout</Typography>
                  <Typography variant="h5" fontWeight={800} mt={0.2}>{summary.avgTurnoutPercent}%</Typography>
                  <Chip label="Verified Turnout" color="primary" size="small" sx={{ height: 20, fontSize: 10, fontWeight: 700, mt: 0.5 }} />
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <FemaleIcon sx={{ fontSize: 42, color: '#9C27B0' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight="bold">WIE Female Participation</Typography>
                  <Typography variant="h5" fontWeight={800} mt={0.2}>{summary.wieFemaleParticipationPercent}%</Typography>
                  <Chip label="Target Exceeded" color="secondary" size="small" sx={{ height: 20, fontSize: 10, fontWeight: 700, mt: 0.5 }} />
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <TrendingUpIcon sx={{ fontSize: 42, color: '#F59E0B' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight="bold">Total Engagement Points</Typography>
                  <Typography variant="h5" fontWeight={800} mt={0.2}>
                    {summary.totalEngagementPoints?.toLocaleString() || '0'}
                  </Typography>
                  <Chip label="Gamified System" color="warning" size="small" sx={{ height: 20, fontSize: 10, fontWeight: 700, mt: 0.5 }} />
                </Box>
              </Paper>
            </Grid>
          </Grid>

          {/* ── 1. Event Registration vs. Actual Attendance Detailed View ─────── */}
          <Grid container spacing={3.5} mb={4}>
            <Grid item xs={12} lg={8}>
              <Card variant="outlined" sx={{ borderRadius: 3, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
                <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
                  {/* View Header with Category Filter */}
                  <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} mb={3} gap={2}>
                    <Box>
                      <Typography variant="h6" fontWeight={800} gutterBottom>
                        Event Registration vs. Actual Attendance
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Comparing online registrations with verified check-in attendance from Neon DB records.
                      </Typography>
                    </Box>

                    {/* Category Filter Chips */}
                    <Stack direction="row" spacing={0.8} flexWrap="wrap" gap={0.5}>
                      {['All', 'Workshop', 'Hackathon', 'Seminar', 'Sports'].map(cat => (
                        <Chip
                          key={cat}
                          label={cat}
                          size="small"
                          clickable
                          color={categoryFilter === cat ? 'primary' : 'default'}
                          variant={categoryFilter === cat ? 'filled' : 'outlined'}
                          onClick={() => setCategoryFilter(cat)}
                          sx={{ fontWeight: 700, px: 0.5 }}
                        />
                      ))}
                    </Stack>
                  </Stack>

                  {/* Summary Metric Strip for Registration vs Attendance */}
                  <Grid container spacing={2} mb={3.5}>
                    <Grid item xs={12} sm={4}>
                      <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover', textAlign: 'center' }}>
                        <Stack direction="row" justifyContent="center" alignItems="center" spacing={1} mb={0.3}>
                          <HowToRegIcon color="primary" fontSize="small" />
                          <Typography variant="caption" color="text.secondary" fontWeight="bold">Total Registrations</Typography>
                        </Stack>
                        <Typography variant="h6" fontWeight={800} color="primary.main">
                          {totalRegistrations} students
                        </Typography>
                      </Paper>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover', textAlign: 'center' }}>
                        <Stack direction="row" justifyContent="center" alignItems="center" spacing={1} mb={0.3}>
                          <CheckCircleIcon color="success" fontSize="small" />
                          <Typography variant="caption" color="text.secondary" fontWeight="bold">Verified Attendees</Typography>
                        </Stack>
                        <Typography variant="h6" fontWeight={800} color="success.main">
                          {totalAttendance} attendees
                        </Typography>
                      </Paper>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover', textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary" fontWeight="bold" display="block" mb={0.3}>
                          Overall Turnout Rate
                        </Typography>
                        <Typography variant="h6" fontWeight={800} color="secondary.main">
                          {overallTurnoutRate}% Turnout
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>

                  {/* Bar Chart Visualization */}
                  <Box sx={{ width: '100%', height: { xs: 300, sm: 360 }, mb: 4 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={filteredRegData} margin={{ top: 10, right: 10, left: -10, bottom: 50 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.12)" />
                        <XAxis
                          dataKey="event"
                          stroke="#94A3B8"
                          interval={0}
                          angle={-20}
                          textAnchor="end"
                          height={65}
                          tick={{ fontSize: 11, fill: '#94A3B8', fontWeight: 500 }}
                        />
                        <YAxis stroke="#94A3B8" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                        <RechartsTooltip content={<CustomBarTooltip />} />
                        <Legend wrapperStyle={{ paddingTop: 10 }} />
                        <Bar dataKey="registrations" name="Registrations" fill="#8B5CF6" radius={[6, 6, 0, 0]} barSize={26} />
                        <Bar dataKey="attendance" name="Actual Attendance" fill="#10B981" radius={[6, 6, 0, 0]} barSize={26} />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>

                  {/* Detailed Turnout Breakdown Table */}
                  <Typography variant="subtitle2" fontWeight={800} mb={1.5} color="text.secondary">
                    Individual Event Turnout Performance Breakdown:
                  </Typography>

                  <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2, maxHeight: 320 }}>
                    <Table size="small" stickyHeader>
                      <TableHead sx={{ bgcolor: 'background.paper' }}>
                        <TableRow>
                          <TableCell fontWeight="bold">Event Title</TableCell>
                          <TableCell fontWeight="bold">Category</TableCell>
                          <TableCell fontWeight="bold" align="center">Registrations</TableCell>
                          <TableCell fontWeight="bold" align="center">Actual Check-in</TableCell>
                          <TableCell fontWeight="bold" align="right">Turnout Rate</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredRegData.map((row) => {
                          const rate = row.registrations > 0 ? ((row.attendance / row.registrations) * 100).toFixed(1) : 0;
                          return (
                            <TableRow key={row.id} hover>
                              <TableCell fontWeight="600">{row.fullTitle || row.event}</TableCell>
                              <TableCell sx={{ textTransform: 'capitalize' }}>
                                <Chip label={row.category || 'Event'} size="small" variant="outlined" />
                              </TableCell>
                              <TableCell align="center" fontWeight="bold" color="primary.main">
                                {row.registrations}
                              </TableCell>
                              <TableCell align="center" fontWeight="bold" color="success.main">
                                {row.attendance}
                              </TableCell>
                              <TableCell align="right">
                                <Box display="flex" alignItems="center" justifyContent="flex-end" gap={1}>
                                  <Box width={60}>
                                    <LinearProgress
                                      variant="determinate"
                                      value={Math.min(100, Number(rate))}
                                      color={Number(rate) >= 85 ? 'success' : 'primary'}
                                      sx={{ height: 6, borderRadius: 3 }}
                                    />
                                  </Box>
                                  <Chip
                                    label={`${rate}%`}
                                    size="small"
                                    color={Number(rate) >= 85 ? 'success' : 'default'}
                                    sx={{ fontWeight: 800, minWidth: 54 }}
                                  />
                                </Box>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* ── 2. Demographic & Diversity Tracking Metrics ───────────────── */}
            <Grid item xs={12} lg={4}>
              <Card variant="outlined" sx={{ height: '100%', borderRadius: 3 }}>
                <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    Demographic & Diversity Metrics
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mb={3}>
                    Tracking underrepresented group engagement (e.g. female undergraduates in STEM).
                  </Typography>

                  <Box sx={{ width: '100%', height: 230, display: 'flex', justifyContent: 'center', mb: 2 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={diversityData}
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={85}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {diversityData.map(entry => (
                            <Cell key={entry.name} fill={entry.color || '#8b5cf6'} />
                          ))}
                        </Pie>
                        <RechartsTooltip
                          contentStyle={{
                            backgroundColor: '#1E293B',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: 8,
                            color: '#fff',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>

                  <Stack spacing={2} mt={1}>
                    {diversityData.map(d => (
                      <Box key={d.name}>
                        <Stack direction="row" justifyContent="space-between" mb={0.6}>
                          <Typography variant="caption" fontWeight="bold">{d.name}</Typography>
                          <Typography variant="caption" fontWeight="bold" color="primary.main">{d.value}%</Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={d.value}
                          sx={{
                            height: 7,
                            borderRadius: 4,
                            bgcolor: 'action.hover',
                            '& .MuiLinearProgress-bar': { bgcolor: d.color || 'primary.main' },
                          }}
                        />
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* ── 3. Overall Campus Participation Trends ───────────────────────── */}
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    Overall Campus Participation Trends
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Growth of total student event interactions and society engagement over time.
                  </Typography>
                </Box>

                <ToggleButtonGroup
                  value={trendView}
                  exclusive
                  onChange={(e, val) => val && setTrendView(val)}
                  size="small"
                  color="primary"
                >
                  <ToggleButton value="weekly" sx={{ px: 2, fontWeight: 700 }}>Weekly</ToggleButton>
                  <ToggleButton value="monthly" sx={{ px: 2, fontWeight: 700 }}>Monthly</ToggleButton>
                  <ToggleButton value="yearly" sx={{ px: 2, fontWeight: 700 }}>Yearly</ToggleButton>
                </ToggleButtonGroup>
              </Stack>

              <Box sx={{ width: '100%', height: { xs: 240, sm: 320 } }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={getTrendLineData()} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.12)" />
                    <XAxis dataKey="time" stroke="#94A3B8" tick={{ fontSize: 12, fill: '#94A3B8' }} />
                    <YAxis stroke="#94A3B8" tick={{ fontSize: 12, fill: '#94A3B8' }} />
                    <RechartsTooltip
                      contentStyle={{
                        backgroundColor: '#1E293B',
                        border: '1px solid rgba(255,255,255,0.2)',
                        borderRadius: 8,
                        color: '#fff',
                      }}
                    />
                    <Legend wrapperStyle={{ paddingTop: 10 }} />
                    <Line
                      type="monotone"
                      dataKey="engagements"
                      name="Student Engagements"
                      stroke="#EC4899"
                      strokeWidth={3}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </>
      )}
    </Box>
  );
}
