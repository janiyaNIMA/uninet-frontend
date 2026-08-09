import { useState, useEffect } from 'react';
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
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';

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

import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import FemaleIcon from '@mui/icons-material/Female';
import PeopleIcon from '@mui/icons-material/People';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';

// Fallback Data
const REGISTRATION_ATTENDANCE_DATA = [
  { event: 'Cloud Workshop', registrations: 120, attendance: 105 },
  { event: 'HackElite 2025', registrations: 250, attendance: 230 },
  { event: 'WIE Summit', registrations: 180, attendance: 165 },
  { event: 'Sports Meet', registrations: 310, attendance: 290 },
  { event: 'FOSS Sprint', registrations: 95, attendance: 88 },
];

const DIVERSITY_PIE_DATA = [
  { name: 'Female Undergraduates', value: 42, color: '#9C27B0' },
  { name: 'Male Undergraduates', value: 54, color: '#1976D2' },
  { name: 'Other / Unspecified', value: 4, color: '#FF9800' },
];

const TRENDS_WEEKLY = [
  { time: 'W1', engagements: 320 },
  { time: 'W2', engagements: 450 },
  { time: 'W3', engagements: 580 },
  { time: 'W4', engagements: 710 },
];

const TRENDS_MONTHLY = [
  { time: 'May', engagements: 1200 },
  { time: 'Jun', engagements: 1850 },
  { time: 'Jul', engagements: 2400 },
  { time: 'Aug', engagements: 3100 },
];

const TRENDS_YEARLY = [
  { time: '2024', engagements: 8500 },
  { time: '2025', engagements: 14200 },
  { time: '2026 (YTD)', engagements: 19800 },
];

export default function Analytics() {
  const [dateRange, setDateRange] = useState('30d');
  const [trendView, setTrendView] = useState('monthly');
  const [summary, setSummary] = useState({
    totalActiveStudents: 1480,
    avgTurnoutPercent: 89.4,
    wieFemaleParticipationPercent: 42.0,
    totalEngagementPoints: 48250,
  });
  const [regData, setRegData] = useState(REGISTRATION_ATTENDANCE_DATA);
  const [diversityData, setDiversityData] = useState(DIVERSITY_PIE_DATA);
  const [trendsMonthly, setTrendsMonthly] = useState(TRENDS_MONTHLY);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await fetch('/api/v1/analytics/dashboard');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            const d = json.data;
            if (d.summaryMetrics) setSummary(d.summaryMetrics);
            if (d.registrationVsAttendance) setRegData(d.registrationVsAttendance);
            if (d.participationTrends) setTrendsMonthly(d.participationTrends);
          }
        }
      } catch (err) {
        console.error('Error fetching analytics dashboard:', err);
      }
    };
    fetchAnalytics();
  }, []);

  const getTrendData = () => {
    if (trendView === 'weekly') return TRENDS_WEEKLY;
    if (trendView === 'yearly') return TRENDS_YEARLY;
    return trendsMonthly;
  };


  return (
    <Box>
      {/* Page Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Participation & Diversity Analytics
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Higher-level data view for society leads and faculty admins monitoring campus engagement and diversity metrics.
          </Typography>
        </Box>

        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel id="date-range-label">Date Range</InputLabel>
          <Select
            labelId="date-range-label"
            value={dateRange}
            label="Date Range"
            onChange={e => setDateRange(e.target.value)}
          >
            <MenuItem value="7d">Last 7 Days</MenuItem>
            <MenuItem value="30d">Last 30 Days</MenuItem>
            <MenuItem value="90d">Last 90 Days</MenuItem>
            <MenuItem value="1y">Academic Year 2026</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      {/* ── Key Metrics Summary Cards ────────────────────────────────────── */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper variant="outlined" sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
            <PeopleIcon sx={{ fontSize: 40, color: 'primary.main' }} />
            <Box>
              <Typography variant="caption" color="text.secondary">Total Active Students</Typography>
              <Typography variant="h6" fontWeight="bold">{summary.totalActiveStudents?.toLocaleString() || '1,480'}</Typography>
              <Chip label="+14% this month" color="success" size="small" sx={{ height: 20, fontSize: 10 }} />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper variant="outlined" sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
            <EventAvailableIcon sx={{ fontSize: 40, color: 'secondary.main' }} />
            <Box>
              <Typography variant="caption" color="text.secondary">Avg Event Turnout</Typography>
              <Typography variant="h6" fontWeight="bold">{summary.avgTurnoutPercent}%</Typography>
              <Chip label="High Conversion" color="primary" size="small" sx={{ height: 20, fontSize: 10 }} />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper variant="outlined" sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
            <FemaleIcon sx={{ fontSize: 40, color: '#9C27B0' }} />
            <Box>
              <Typography variant="caption" color="text.secondary">WIE Female Participation</Typography>
              <Typography variant="h6" fontWeight="bold">{summary.wieFemaleParticipationPercent}%</Typography>
              <Chip label="+6% YoY Increase" color="secondary" size="small" sx={{ height: 20, fontSize: 10 }} />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper variant="outlined" sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
            <TrendingUpIcon sx={{ fontSize: 40, color: 'warning.main' }} />
            <Box>
              <Typography variant="caption" color="text.secondary">Total Engagement Points</Typography>
              <Typography variant="h6" fontWeight="bold">{summary.totalEngagementPoints?.toLocaleString() || '48,250'}</Typography>
              <Chip label="Gamified Active" color="warning" size="small" sx={{ height: 20, fontSize: 10 }} />
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* ── 1. Event Registration & Attendance Analytics ──────────────────── */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Event Registration vs. Actual Attendance
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Comparing total online event registrations with verified check-in attendance.
              </Typography>

              <Box sx={{ width: '100%', height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={regData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="event" />
                    <YAxis />
                    <RechartsTooltip />
                    <Legend />
                    <Bar dataKey="registrations" name="Registrations" fill="#1976D2" />
                    <Bar dataKey="attendance" name="Actual Attendance" fill="#2E7D32" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>


        {/* ── 2. Demographic & Diversity Tracking Metrics ───────────────── */}
        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Demographic & Diversity Metrics
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                Tracking underrepresented group engagement (e.g. female undergraduates in STEM).
              </Typography>

              <Box sx={{ width: '100%', height: 220, display: 'flex', justifyContent: 'center' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={DIVERSITY_PIE_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {DIVERSITY_PIE_DATA.map(entry => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>

              <Stack spacing={1} mt={1}>
                {DIVERSITY_PIE_DATA.map(d => (
                  <Box key={d.name}>
                    <Stack direction="row" justifyContent="space-between" mb={0.5}>
                      <Typography variant="caption" fontWeight="medium">{d.name}</Typography>
                      <Typography variant="caption" fontWeight="bold">{d.value}%</Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={d.value}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        bgcolor: 'action.hover',
                        '& .MuiLinearProgress-bar': { bgcolor: d.color },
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
      <Card variant="outlined">
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={2}>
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
              <ToggleButton value="weekly">Weekly</ToggleButton>
              <ToggleButton value="monthly">Monthly</ToggleButton>
              <ToggleButton value="yearly">Yearly</ToggleButton>
            </ToggleButtonGroup>
          </Stack>

          <Box sx={{ width: '100%', height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={getTrendData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <RechartsTooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="engagements"
                  name="Student Engagements"
                  stroke="#9C27B0"
                  strokeWidth={3}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
