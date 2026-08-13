import { useState, useEffect } from 'react';
import { fetchApi, authHeader } from '../utils/api';

// MUI Components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Grid from '@mui/material/Grid';
import Tooltip from '@mui/material/Tooltip';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import { DataGrid } from '@mui/x-data-grid';

// MUI Icons
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import VisibilityIcon from '@mui/icons-material/Visibility';
import BlockIcon from '@mui/icons-material/Block';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import DeleteIcon from '@mui/icons-material/Delete';

const INITIAL_FALLBACK_CANDIDATES = [
  {
    id: 1,
    name: "Kavindi Bandara",
    email: "kavindi@wusl.ac.lk",
    initials: "KB",
    badgeLevel: "Gold",
    points: 620,
    matchScore: 96,
    appliedFor: "HackElite 2026 OC Lead",
    type: "applicant",
    academicBackground: "BSc Hons Computer Science (3rd Year)",
    skills: ["Full-Stack Dev", "Event Management", "UI/UX"],
    pastContributions: "Sub-committee Lead for PCB Workshop 2025; 4 hackathon wins.",
    rating: 5.0,
    status: "Pending"
  },
  {
    id: 2,
    name: "Sahan Perera",
    email: "sahan@wusl.ac.lk",
    initials: "SP",
    badgeLevel: "Silver",
    points: 410,
    matchScore: 92,
    appliedFor: "HackElite 2026 Logistics OC",
    type: "applicant",
    academicBackground: "BSc Industrial Management (2nd Year)",
    skills: ["Logistics", "Budgeting", "Vendor Relations"],
    pastContributions: "Coordinator for Sports Meet 2025; Active E-Club member.",
    rating: 4.5,
    status: "Pending"
  },
  {
    id: 3,
    name: "Dilini Wickramasinghe",
    email: "dilini@wusl.ac.lk",
    initials: "DW",
    badgeLevel: "Platinum",
    points: 890,
    matchScore: 98,
    appliedFor: "IEEE CS Vice Chair",
    type: "ai_suggested",
    academicBackground: "BSc Hons Software Engineering (3rd Year)",
    skills: ["Cloud Architecture", "AI/ML", "Team Leadership"],
    pastContributions: "FOSS Community Lead; GSOC Contributor; WIE Senior Ambassador.",
    rating: 5.0,
    status: "Pending"
  },
  {
    id: 4,
    name: "Tharindu Fernando",
    email: "tharindu@wusl.ac.lk",
    initials: "TF",
    badgeLevel: "Bronze",
    points: 220,
    matchScore: 78,
    appliedFor: "HackElite 2026 Design OC",
    type: "applicant",
    academicBackground: "BSc Applied Sciences (1st Year)",
    skills: ["Graphic Design", "Figma", "Video Editing"],
    pastContributions: "Created promotional flyers for IEEE CS Bootcamp.",
    rating: 4.0,
    status: "Pending"
  },
  {
    id: 5,
    name: "Nipuni Jayawardena",
    email: "nipuni@wusl.ac.lk",
    initials: "NJ",
    badgeLevel: "Gold",
    points: 580,
    matchScore: 94,
    appliedFor: "WIE Mentorship OC Lead",
    type: "ai_suggested",
    academicBackground: "BSc Hons Computer Science (3rd Year)",
    skills: ["Mentorship", "Public Speaking", "Diversity Outreach"],
    pastContributions: "WIE Leadership Summit Lead Coordinator; Alumnae Liaison.",
    rating: 5.0,
    status: "Pending"
  }
];

export default function RecruitmentPipeline() {
  const [tabValue, setTabValue] = useState(0); // 0: All Candidates, 1: Direct Applicants, 2: AI-Matched Suggestions
  const [statusFilter, setStatusFilter] = useState('All'); // All, Pending, Under Review, Recruited, Ignored
  const [candidatesState, setCandidatesState] = useState(INITIAL_FALLBACK_CANDIDATES);
  const [selectedCandidate, setSelectedCandidate] = useState(INITIAL_FALLBACK_CANDIDATES[0]);
  const [loading, setLoading] = useState(false);

  // Feedback State
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');
  const [snackSeverity, setSnackSeverity] = useState('success');

  // New Application Dialog State
  const [openAddModal, setOpenAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [newApplicant, setNewApplicant] = useState({
    name: '',
    email: '',
    appliedFor: 'Sub-Committee Member',
    academicBackground: 'BSc Hons Computer Science (2nd Year)',
    skills: 'React, Node.js, Event Planning',
    pastContributions: 'Volunteered for IEEE Day 2025'
  });

  const fetchCandidates = async () => {
    setLoading(true);
    try {
      const res = await fetchApi('/recruitment/candidates', { headers: authHeader() });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          setCandidatesState(json.data);
          setSelectedCandidate(json.data[0]);
        }
      }
    } catch (err) {
      console.error('Error fetching recruitment candidates from database:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const filteredCandidates = candidatesState.filter(c => {
    // 1. Source filter
    if (tabValue === 1 && c.type !== 'applicant') return false;
    if (tabValue === 2 && c.type !== 'ai_suggested') return false;

    // 2. Status filter
    if (statusFilter !== 'All') {
      if (statusFilter === 'Recruited' && c.status !== 'Recruited' && c.status !== 'Invited') return false;
      if (statusFilter !== 'Recruited' && c.status !== statusFilter) return false;
    }
    return true;
  });

  // Pipeline Metric Counts
  const totalCount = candidatesState.length;
  const pendingCount = candidatesState.filter(c => c.status === 'Pending').length;
  const reviewCount = candidatesState.filter(c => c.status === 'Under Review').length;
  const recruitedCount = candidatesState.filter(c => c.status === 'Recruited' || c.status === 'Invited').length;
  const ignoredCount = candidatesState.filter(c => c.status === 'Ignored').length;

  // ── Action Handlers ────────────────────────────────────────────────────────
  const updateCandidateStatusInState = (candidateId, newStatus) => {
    setCandidatesState(prev =>
      prev.map(c => (c.id === candidateId ? { ...c, status: newStatus } : c))
    );
    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleReviewCandidate = async (candidate) => {
    updateCandidateStatusInState(candidate.id, 'Under Review');
    try {
      await fetchApi(`/recruitment/candidates/${candidate.id}/review`, {
        method: 'POST',
        headers: authHeader(),
      });
    } catch (err) {
      console.error('Error reviewing candidate:', err);
    }
    setSnackSeverity('info');
    setSnackMsg(`Application for ${candidate.name} is now Under Review.`);
    setSnackOpen(true);
  };

  const handleRecruitCandidate = async (candidate) => {
    updateCandidateStatusInState(candidate.id, 'Recruited');
    try {
      await fetchApi(`/recruitment/candidates/${candidate.id}/recruit`, {
        method: 'POST',
        headers: authHeader(),
      });
    } catch (err) {
      console.error('Error recruiting candidate:', err);
    }
    setSnackSeverity('success');
    setSnackMsg(`🎉 ${candidate.name} has been successfully RECRUITED to the committee!`);
    setSnackOpen(true);
  };

  const handleIgnoreCandidate = async (candidate) => {
    updateCandidateStatusInState(candidate.id, 'Ignored');
    try {
      await fetchApi(`/recruitment/candidates/${candidate.id}/ignore`, {
        method: 'POST',
        headers: authHeader(),
      });
    } catch (err) {
      console.error('Error ignoring candidate:', err);
    }
    setSnackSeverity('warning');
    setSnackMsg(`Application for ${candidate.name} has been marked as Ignored.`);
    setSnackOpen(true);
  };

  const handleRatingChange = async (candidate, newRating) => {
    if (!candidate || !newRating) return;
    setCandidatesState(prev =>
      prev.map(c => (c.id === candidate.id ? { ...c, rating: newRating } : c))
    );
    setSelectedCandidate(prev => ({ ...prev, rating: newRating }));

    try {
      await fetchApi(`/recruitment/candidates/${candidate.id}`, {
        method: 'PUT',
        headers: authHeader(),
        body: JSON.stringify({ rating: newRating }),
      });
      setSnackSeverity('success');
      setSnackMsg(`Updated rating for ${candidate.name} to ${newRating} ★`);
      setSnackOpen(true);
    } catch (err) {
      console.error('Error updating candidate rating in DB:', err);
    }
  };

  const handleDeleteCandidate = async (candidateId) => {
    try {
      await fetchApi(`/recruitment/candidates/${candidateId}`, {
        method: 'DELETE',
        headers: authHeader(),
      });
    } catch (err) {
      console.error('Error deleting candidate:', err);
    }

    const updated = candidatesState.filter(c => c.id !== candidateId);
    setCandidatesState(updated);
    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate(updated.length > 0 ? updated[0] : null);
    }
    setSnackSeverity('info');
    setSnackMsg('Candidate application removed from pipeline database.');
    setSnackOpen(true);
  };

  const handleCreateApplicant = async (e) => {
    e.preventDefault();
    if (!newApplicant.name || !newApplicant.email) return;
    setSubmitting(true);

    try {
      const skillsArray = newApplicant.skills.split(',').map(s => s.trim()).filter(Boolean);
      const res = await fetchApi('/recruitment/candidates', {
        method: 'POST',
        headers: authHeader(),
        body: JSON.stringify({
          name: newApplicant.name,
          email: newApplicant.email,
          appliedFor: newApplicant.appliedFor,
          academicBackground: newApplicant.academicBackground,
          skills: skillsArray,
          pastContributions: newApplicant.pastContributions,
          type: 'applicant',
          status: 'Pending',
          badgeLevel: 'Silver',
          matchScore: 88
        })
      });
      
      const json = await res.json();
      if (json.success && json.data) {
        setCandidatesState(prev => [json.data, ...prev]);
        setSelectedCandidate(json.data);
        setSnackSeverity('success');
        setSnackMsg(`Applicant '${newApplicant.name}' added to pipeline database!`);
      } else {
        const fallbackObj = {
          id: Date.now(),
          name: newApplicant.name,
          email: newApplicant.email,
          initials: newApplicant.name.slice(0, 2).toUpperCase(),
          appliedFor: newApplicant.appliedFor,
          academicBackground: newApplicant.academicBackground,
          skills: skillsArray,
          pastContributions: newApplicant.pastContributions,
          type: 'applicant',
          status: 'Pending',
          badgeLevel: 'Silver',
          matchScore: 88,
          rating: 4.5
        };
        setCandidatesState(prev => [fallbackObj, ...prev]);
        setSelectedCandidate(fallbackObj);
        setSnackSeverity('success');
        setSnackMsg(`Applicant '${newApplicant.name}' added to pipeline!`);
      }
    } catch (err) {
      const fallbackObj = {
        id: Date.now(),
        name: newApplicant.name,
        email: newApplicant.email,
        initials: newApplicant.name.slice(0, 2).toUpperCase(),
        appliedFor: newApplicant.appliedFor,
        academicBackground: newApplicant.academicBackground,
        skills: newApplicant.skills.split(',').map(s => s.trim()),
        pastContributions: newApplicant.pastContributions,
        type: 'applicant',
        status: 'Pending',
        badgeLevel: 'Silver',
        matchScore: 88,
        rating: 4.5
      };
      setCandidatesState(prev => [fallbackObj, ...prev]);
      setSelectedCandidate(fallbackObj);
      setSnackSeverity('success');
      setSnackMsg(`Applicant '${newApplicant.name}' added to pipeline!`);
    } finally {
      setSubmitting(false);
      setSnackOpen(true);
      setOpenAddModal(false);
      setNewApplicant({
        name: '',
        email: '',
        appliedFor: 'Sub-Committee Member',
        academicBackground: 'BSc Hons Computer Science (2nd Year)',
        skills: 'React, Node.js, Event Planning',
        pastContributions: 'Volunteered for IEEE Day 2025'
      });
    }
  };

  const renderStatusChip = (status) => {
    switch (status) {
      case 'Recruited':
      case 'Invited':
        return <Chip label="Recruited ✓" color="success" size="small" icon={<CheckCircleIcon />} sx={{ fontWeight: 700 }} />;
      case 'Under Review':
        return <Chip label="Under Review" color="info" size="small" icon={<VisibilityIcon />} sx={{ fontWeight: 700 }} />;
      case 'Ignored':
        return <Chip label="Ignored" color="error" size="small" variant="outlined" icon={<BlockIcon />} sx={{ fontWeight: 700 }} />;
      case 'Pending':
      default:
        return <Chip label="Pending" color="warning" size="small" variant="outlined" sx={{ fontWeight: 700 }} />;
    }
  };

  const columns = [
    {
      field: 'name',
      headerName: 'Candidate',
      width: 250,
      renderCell: (params) => (
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ height: '100%', py: 1 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 38, height: 38, fontSize: 14, fontWeight: 'bold', flexShrink: 0 }}>
            {params.row.initials || 'ST'}
          </Avatar>
          <Box minWidth={0}>
            <Typography variant="body2" fontWeight="bold" lineHeight={1.2} noWrap>
              {params.row.name}
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block" noWrap sx={{ mt: 0.3 }}>
              {params.row.appliedFor}
            </Typography>
          </Box>
        </Stack>
      ),
    },
    {
      field: 'matchScore',
      headerName: 'AI Match',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={`${params.value || 85}% Match`}
          color={params.value >= 90 ? 'success' : 'primary'}
          size="small"
          icon={<AutoAwesomeIcon fontSize="small" />}
          sx={{ fontWeight: 700 }}
        />
      ),
    },
    {
      field: 'badgeLevel',
      headerName: 'Badge Tier',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value || 'Gold'}
          color={params.value === 'Platinum' ? 'secondary' : params.value === 'Gold' ? 'warning' : 'default'}
          size="small"
          variant="outlined"
          sx={{ fontWeight: 700 }}
        />
      ),
    },
    {
      field: 'type',
      headerName: 'Source',
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value === 'ai_suggested' ? 'AI Candidate' : 'Applicant'}
          color={params.value === 'ai_suggested' ? 'secondary' : 'default'}
          size="small"
          sx={{ fontWeight: 600 }}
        />
      ),
    },
    {
      field: 'rating',
      headerName: 'Rating',
      width: 120,
      renderCell: (params) => <Rating value={params.value || 4.5} precision={0.5} size="small" readOnly />,
    },
    {
      field: 'status',
      headerName: 'Pipeline Stage',
      width: 140,
      renderCell: (params) => renderStatusChip(params.value),
    },
  ];

  return (
    <Box sx={{ pb: 4 }}>
      {/* ── Page Header Toolbar (Collision Fixed with Flexbox) ─────────────── */}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', md: 'center' }}
        mb={4}
        gap={2.5}
      >
        <Box sx={{ flex: 1, minWidth: 0, mr: { md: 2 } }}>
          <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: -0.5, color: '#F8FAFC' }}>
            Executive Committee Recruitment Pipeline
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.8}>
            Review student applications, inspect AI-matched candidate scores, and recruit or pass candidates.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={() => setOpenAddModal(true)}
          sx={{
            flexShrink: 0,
            borderRadius: 2.5,
            px: 3,
            py: 1.2,
            fontWeight: 700,
            textTransform: 'none',
            bgcolor: '#7C3AED',
            '&:hover': { bgcolor: '#6D28D9' },
            boxShadow: '0 4px 14px rgba(124, 58, 237, 0.35)',
            width: { xs: '100%', sm: 'auto' }
          }}
        >
          Add Student Application
        </Button>
      </Stack>

      {/* ── Summary Metric Cards Row ───────────────────────────────────────── */}
      <Grid container spacing={2.5} mb={4}>
        <Grid item xs={6} sm={2.4}>
          <Paper variant="outlined" sx={{ p: 2.5, textAlign: 'center', borderRadius: 3, borderColor: 'rgba(255,255,255,0.1)' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold">
              Total Applications
            </Typography>
            <Typography variant="h4" fontWeight={800} color="primary.main" mt={0.8}>
              {totalCount}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={2.4}>
          <Paper variant="outlined" sx={{ p: 2.5, textAlign: 'center', borderRadius: 3, borderColor: 'warning.light' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold">
              Pending
            </Typography>
            <Typography variant="h4" fontWeight={800} color="warning.main" mt={0.8}>
              {pendingCount}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={2.4}>
          <Paper variant="outlined" sx={{ p: 2.5, textAlign: 'center', borderRadius: 3, borderColor: 'info.light' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold">
              Under Review
            </Typography>
            <Typography variant="h4" fontWeight={800} color="info.main" mt={0.8}>
              {reviewCount}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={2.4}>
          <Paper variant="outlined" sx={{ p: 2.5, textAlign: 'center', borderRadius: 3, borderColor: 'success.light' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold">
              Recruited
            </Typography>
            <Typography variant="h4" fontWeight={800} color="success.main" mt={0.8}>
              {recruitedCount}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={2.4}>
          <Paper variant="outlined" sx={{ p: 2.5, textAlign: 'center', borderRadius: 3, borderColor: 'error.light' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold">
              Ignored
            </Typography>
            <Typography variant="h4" fontWeight={800} color="error.main" mt={0.8}>
              {ignoredCount}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* ── Tabs & Status Filters Bar ───────────────────────────────────────── */}
      <Paper variant="outlined" sx={{ mb: 4, borderRadius: 3 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" px={2} py={0.5}>
          <Tabs
            value={tabValue}
            onChange={(e, val) => setTabValue(val)}
            indicatorColor="primary"
            textColor="primary"
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label={`All Candidates (${candidatesState.length})`} sx={{ fontWeight: 700, py: 2 }} />
            <Tab label={`Direct Applicants (${candidatesState.filter(c => c.type === 'applicant').length})`} sx={{ fontWeight: 700, py: 2 }} />
            <Tab
              label={
                <Stack direction="row" alignItems="center" spacing={0.8}>
                  <AutoAwesomeIcon fontSize="small" color="secondary" />
                  <span>AI Suggestions ({candidatesState.filter(c => c.type === 'ai_suggested').length})</span>
                </Stack>
              }
              sx={{ fontWeight: 700, py: 2 }}
            />
          </Tabs>

          <Stack direction="row" spacing={1} p={1.5} flexWrap="wrap" gap={0.8}>
            {['All', 'Pending', 'Under Review', 'Recruited', 'Ignored'].map((status) => (
              <Chip
                key={status}
                label={status}
                size="small"
                clickable
                color={statusFilter === status ? 'primary' : 'default'}
                variant={statusFilter === status ? 'filled' : 'outlined'}
                onClick={() => setStatusFilter(status)}
                sx={{ fontWeight: 600, px: 1, py: 0.4 }}
              />
            ))}
          </Stack>
        </Stack>
      </Paper>

      {/* ── DataGrid & Candidate Review Card Layout ──────────────────────── */}
      <Grid container spacing={3.5}>
        {/* Left: Applicant & AI Candidates DataGrid */}
        <Grid item xs={12} lg={7}>
          <Paper variant="outlined" sx={{ minHeight: 560, height: '100%', width: '100%', borderRadius: 3, overflow: 'hidden' }}>
            <DataGrid
              rows={filteredCandidates}
              columns={columns}
              rowHeight={68}
              pageSize={6}
              rowsPerPageOptions={[6, 12]}
              loading={loading}
              disableSelectionOnClick
              onRowClick={(params) => setSelectedCandidate(params.row)}
              sx={{
                border: 'none',
                '& .MuiDataGrid-columnHeaders': {
                  minHeight: '56px !important',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
                },
                '& .MuiDataGrid-columnHeader': {
                  paddingLeft: 1.5,
                  paddingRight: 1.5,
                },
                '& .MuiDataGrid-cell': {
                  paddingLeft: 1.5,
                  paddingRight: 1.5,
                  py: 0.9,
                  borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
                },
                '& .MuiDataGrid-row': {
                  cursor: 'pointer',
                  minHeight: '72px !important',
                },
                '& .MuiDataGrid-row:hover': { bgcolor: 'rgba(139, 92, 246, 0.08)' }
              }}
            />
          </Paper>
        </Grid>

        {/* Right: Candidate Review Card & Pipeline Actions ───────────────── */}
        <Grid item xs={12} lg={5}>
          {selectedCandidate ? (
            <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
              <CardContent sx={{ flex: 1, p: 3.5 }}>
                <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                  <Avatar sx={{ width: 58, height: 58, bgcolor: 'primary.main', fontSize: 22, fontWeight: 'bold', flexShrink: 0 }}>
                    {selectedCandidate.initials || 'ST'}
                  </Avatar>
                  <Box flex={1} minWidth={0}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1}>
                      <Typography variant="subtitle1" fontWeight={700} noWrap>
                        {selectedCandidate.name}
                      </Typography>
                      <IconButton size="small" color="error" onClick={() => handleDeleteCandidate(selectedCandidate.id)} sx={{ p: 0.8 }}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                    <Typography variant="caption" color="text.secondary" display="block" noWrap sx={{ mt: 0.2 }}>
                      {selectedCandidate.email}
                    </Typography>
                    <Stack direction="row" spacing={1} mt={1} flexWrap="wrap" gap={0.5}>
                      <Chip label={`${selectedCandidate.badgeLevel || 'Gold'} Tier`} size="small" color="warning" sx={{ fontWeight: 700 }} />
                      <Chip label={`${selectedCandidate.matchScore || 90}% AI Match`} size="small" color="success" sx={{ fontWeight: 700 }} />
                    </Stack>
                  </Box>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Stack spacing={2.5}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Applied Position / Drive:
                    </Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ mt: 0.3 }}>{selectedCandidate.appliedFor}</Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Academic Degree Program:
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.3 }}>{selectedCandidate.academicBackground}</Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Verified Skills & Technical Competencies:
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" gap={0.8} mt={0.8}>
                      {Array.isArray(selectedCandidate.skills) ? (
                        selectedCandidate.skills.map(s => (
                          <Chip key={s} label={s} size="small" variant="outlined" color="primary" sx={{ fontWeight: 600 }} />
                        ))
                      ) : (
                        <Chip label={selectedCandidate.skills} size="small" variant="outlined" color="primary" sx={{ fontWeight: 600 }} />
                      )}
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Past Co-Curricular Contributions:
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', bgcolor: 'action.hover', p: 1.8, borderRadius: 2, mt: 0.8 }}>
                      "{selectedCandidate.pastContributions || 'No previous history recorded.'}"
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Evaluation Score Rating:
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1.5} mt={0.8}>
                      <Rating
                        value={selectedCandidate.rating || 4.5}
                        precision={0.5}
                        size="small"
                        onChange={(e, newVal) => handleRatingChange(selectedCandidate, newVal)}
                      />
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        ({selectedCandidate.rating || 4.5} / 5.0)
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>

              {/* Pipeline Action Buttons */}
              <Box p={3} pt={1.5} bgcolor="background.default" borderTop="1px solid" borderColor="divider">
                <Typography variant="caption" fontWeight="bold" color="text.secondary" display="block" mb={1.2}>
                  Pipeline Status Actions:
                </Typography>
                <Stack spacing={1.5}>
                  <Stack direction="row" spacing={1.5}>
                    {/* Review Button */}
                    <Tooltip title="Mark application as Under Review">
                      <Button
                        fullWidth
                        variant={selectedCandidate.status === 'Under Review' ? 'contained' : 'outlined'}
                        color="info"
                        startIcon={<VisibilityIcon />}
                        disabled={selectedCandidate.status === 'Under Review'}
                        onClick={() => handleReviewCandidate(selectedCandidate)}
                        sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 2, py: 0.9 }}
                      >
                        {selectedCandidate.status === 'Under Review' ? 'Reviewing' : 'Review'}
                      </Button>
                    </Tooltip>

                    {/* Ignore Button */}
                    <Tooltip title="Ignore / Reject student application">
                      <Button
                        fullWidth
                        variant={selectedCandidate.status === 'Ignored' ? 'contained' : 'outlined'}
                        color="error"
                        startIcon={<BlockIcon />}
                        disabled={selectedCandidate.status === 'Ignored'}
                        onClick={() => handleIgnoreCandidate(selectedCandidate)}
                        sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 2, py: 0.9 }}
                      >
                        {selectedCandidate.status === 'Ignored' ? 'Ignored' : 'Ignore'}
                      </Button>
                    </Tooltip>
                  </Stack>

                  {/* Recruit Button */}
                  <Button
                    fullWidth
                    variant="contained"
                    color="success"
                    startIcon={selectedCandidate.status === 'Recruited' || selectedCandidate.status === 'Invited' ? <CheckCircleIcon /> : <HowToRegIcon />}
                    disabled={selectedCandidate.status === 'Recruited' || selectedCandidate.status === 'Invited'}
                    onClick={() => handleRecruitCandidate(selectedCandidate)}
                    sx={{ py: 1.2, fontWeight: 800, borderRadius: 2, textTransform: 'none' }}
                  >
                    {selectedCandidate.status === 'Recruited' || selectedCandidate.status === 'Invited' ? 'Recruited to Committee ✓' : 'Recruit Candidate'}
                  </Button>
                </Stack>
              </Box>
            </Card>
          ) : (
            <Paper variant="outlined" sx={{ p: 5, textAlign: 'center', borderRadius: 3 }}>
              <Typography color="text.secondary">Select a candidate application to review.</Typography>
            </Paper>
          )}
        </Grid>
      </Grid>

      {/* ── Add Candidate Modal ────────────────────────────────────────────── */}
      <Dialog open={openAddModal} onClose={() => setOpenAddModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight="bold">Add Student Application to Database</DialogTitle>
        <form onSubmit={handleCreateApplicant}>
          <DialogContent dividers>
            <Stack spacing={2.5} pt={1}>
              <TextField
                label="Student Name"
                fullWidth
                size="small"
                required
                value={newApplicant.name}
                onChange={(e) => setNewApplicant({ ...newApplicant, name: e.target.value })}
              />
              <TextField
                label="Student Email"
                fullWidth
                size="small"
                type="email"
                required
                value={newApplicant.email}
                onChange={(e) => setNewApplicant({ ...newApplicant, email: e.target.value })}
              />
              <TextField
                label="Applied Role / Drive"
                fullWidth
                size="small"
                value={newApplicant.appliedFor}
                onChange={(e) => setNewApplicant({ ...newApplicant, appliedFor: e.target.value })}
              />
              <TextField
                label="Academic Background"
                fullWidth
                size="small"
                value={newApplicant.academicBackground}
                onChange={(e) => setNewApplicant({ ...newApplicant, academicBackground: e.target.value })}
              />
              <TextField
                label="Skills (comma separated)"
                fullWidth
                size="small"
                value={newApplicant.skills}
                onChange={(e) => setNewApplicant({ ...newApplicant, skills: e.target.value })}
              />
              <TextField
                label="Past Contributions & Achievements"
                multiline
                rows={3}
                fullWidth
                size="small"
                value={newApplicant.pastContributions}
                onChange={(e) => setNewApplicant({ ...newApplicant, pastContributions: e.target.value })}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2.5 }}>
            <Button onClick={() => setOpenAddModal(false)} sx={{ textTransform: 'none' }}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : <PersonAddIcon />}
              sx={{ fontWeight: 700, borderRadius: 2, textTransform: 'none' }}
            >
              {submitting ? 'Submitting...' : 'Submit Application to Database'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Feedback Snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3200}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackSeverity} onClose={() => setSnackOpen(false)} variant="filled" sx={{ fontWeight: 600 }}>
          {snackMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
