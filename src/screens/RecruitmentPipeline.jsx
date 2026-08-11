import { useState, useEffect } from 'react';
import { fetchApi, authHeader } from '../utils/api';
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
import { DataGrid } from '@mui/x-data-grid';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import VisibilityIcon from '@mui/icons-material/Visibility';
import BlockIcon from '@mui/icons-material/Block';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import HowToRegIcon from '@mui/icons-material/HowToReg';

export default function RecruitmentPipeline() {
  const [tabValue, setTabValue] = useState(0); // 0: All Candidates, 1: Direct Applicants, 2: AI-Matched Suggestions
  const [statusFilter, setStatusFilter] = useState('All'); // All, Pending, Under Review, Recruited, Ignored
  const [candidatesState, setCandidatesState] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');
  const [snackSeverity, setSnackSeverity] = useState('success');

  // New Application Dialog State
  const [openAddModal, setOpenAddModal] = useState(false);
  const [newApplicant, setNewApplicant] = useState({
    name: '',
    email: '',
    appliedFor: 'Sub-Committee Member',
    academicBackground: 'BSc Hons Computer Science (2nd Year)',
    skills: 'React, Node.js, Event Planning',
    pastContributions: 'Volunteered for IEEE Day 2025'
  });

  useEffect(() => {
    const fetchCandidates = async () => {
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
        console.error('Error fetching recruitment candidates:', err);
      }
    };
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

  // Calculate Pipeline Metric Counts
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

  const handleCreateApplicant = async () => {
    if (!newApplicant.name || !newApplicant.email) return;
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
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setCandidatesState(prev => [json.data, ...prev]);
          setSelectedCandidate(json.data);
          setSnackSeverity('success');
          setSnackMsg(`Applicant ${newApplicant.name} added to pipeline.`);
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
      }
    } catch (err) {
      console.error('Error adding applicant:', err);
    }
  };

  const renderStatusChip = (status) => {
    switch (status) {
      case 'Recruited':
      case 'Invited':
        return <Chip label="Recruited ✓" color="success" size="small" icon={<CheckCircleIcon />} />;
      case 'Under Review':
        return <Chip label="Under Review" color="info" size="small" icon={<VisibilityIcon />} />;
      case 'Ignored':
        return <Chip label="Ignored" color="error" size="small" variant="outlined" icon={<BlockIcon />} />;
      case 'Pending':
      default:
        return <Chip label="Pending" color="warning" size="small" variant="outlined" />;
    }
  };

  const columns = [
    {
      field: 'name',
      headerName: 'Candidate',
      width: 220,
      renderCell: (params) => (
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ height: '100%' }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32, fontSize: 13 }}>
            {params.row.initials}
          </Avatar>
          <Box>
            <Typography variant="body2" fontWeight="bold" lineHeight={1.2}>
              {params.row.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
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
          label={`${params.value}% Match`}
          color={params.value >= 90 ? 'success' : 'primary'}
          size="small"
          icon={<AutoAwesomeIcon fontSize="small" />}
        />
      ),
    },
    {
      field: 'badgeLevel',
      headerName: 'Badge Tier',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={params.value === 'Platinum' ? 'secondary' : params.value === 'Gold' ? 'warning' : 'default'}
          size="small"
          variant="outlined"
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
        />
      ),
    },
    {
      field: 'rating',
      headerName: 'Rating',
      width: 120,
      renderCell: (params) => <Rating value={params.value} precision={0.5} size="small" readOnly />,
    },
    {
      field: 'status',
      headerName: 'Pipeline Stage',
      width: 140,
      renderCell: (params) => renderStatusChip(params.value),
    },
  ];

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} mb={2} gap={2}>
        <Box>
          <Typography variant="h5" fontWeight="bold">
            Executive Committee Recruitment Pipeline
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Review student applications, inspect AI-matched candidate scores, and recruit or pass candidates.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={() => setOpenAddModal(true)}
          sx={{ borderRadius: 2 }}
        >
          Add Student Application
        </Button>
      </Stack>

      {/* ── Summary Metric Cards ─────────────────────────────────────────────── */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={6} sm={2.4}>
          <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderColor: 'divider' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold">
              Total Applications
            </Typography>
            <Typography variant="h5" fontWeight="bold" color="primary.main">
              {totalCount}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={2.4}>
          <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderColor: 'warning.light' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold">
              Pending
            </Typography>
            <Typography variant="h5" fontWeight="bold" color="warning.main">
              {pendingCount}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={2.4}>
          <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderColor: 'info.light' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold">
              Under Review
            </Typography>
            <Typography variant="h5" fontWeight="bold" color="info.main">
              {reviewCount}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={2.4}>
          <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderColor: 'success.light' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold">
              Recruited
            </Typography>
            <Typography variant="h5" fontWeight="bold" color="success.main">
              {recruitedCount}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={2.4}>
          <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderColor: 'error.light' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold">
              Ignored
            </Typography>
            <Typography variant="h5" fontWeight="bold" color="error.main">
              {ignoredCount}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* ── Tabs & Status Filters ───────────────────────────────────────────── */}
      <Paper variant="outlined" sx={{ mb: 3 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" px={1}>
          <Tabs
            value={tabValue}
            onChange={(e, val) => setTabValue(val)}
            indicatorColor="primary"
            textColor="primary"
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label={`All Candidates (${candidatesState.length})`} />
            <Tab label={`Direct Applicants (${candidatesState.filter(c => c.type === 'applicant').length})`} />
            <Tab
              label={
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <AutoAwesomeIcon fontSize="small" color="secondary" />
                  <span>AI Suggestions ({candidatesState.filter(c => c.type === 'ai_suggested').length})</span>
                </Stack>
              }
            />
          </Tabs>

          <Stack direction="row" spacing={1} p={1.5} flexWrap="wrap" gap={0.5}>
            {['All', 'Pending', 'Under Review', 'Recruited', 'Ignored'].map((status) => (
              <Chip
                key={status}
                label={status}
                size="small"
                clickable
                color={statusFilter === status ? 'primary' : 'default'}
                variant={statusFilter === status ? 'filled' : 'outlined'}
                onClick={() => setStatusFilter(status)}
              />
            ))}
          </Stack>
        </Stack>
      </Paper>

      {/* ── DataGrid & Candidate Review Card Layout ──────────────────────── */}
      <Grid container spacing={3}>
        {/* Left: Applicant & AI Candidates DataGrid */}
        <Grid item xs={12} lg={7}>
          <Paper variant="outlined" sx={{ height: 500, width: '100%' }}>
            <DataGrid
              rows={filteredCandidates}
              columns={columns}
              pageSize={6}
              rowsPerPageOptions={[6]}
              disableSelectionOnClick
              onRowClick={(params) => setSelectedCandidate(params.row)}
              sx={{ border: 'none' }}
            />
          </Paper>
        </Grid>

        {/* Right: Candidate Review Card & Pipeline Actions ───────────────── */}
        <Grid item xs={12} lg={5}>
          {selectedCandidate ? (
            <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 1 }}>
              <CardContent sx={{ flex: 1 }}>
                <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                  <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main', fontSize: 22, fontWeight: 'bold' }}>
                    {selectedCandidate.initials}
                  </Avatar>
                  <Box flex={1}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="subtitle1" fontWeight="bold">
                        {selectedCandidate.name}
                      </Typography>
                      {renderStatusChip(selectedCandidate.status)}
                    </Stack>
                    <Typography variant="caption" color="text.secondary" display="block">
                      {selectedCandidate.email}
                    </Typography>
                    <Stack direction="row" spacing={1} mt={0.5}>
                      <Chip label={`${selectedCandidate.badgeLevel} Tier`} size="small" color="warning" />
                      <Chip label={`${selectedCandidate.matchScore}% AI Match`} size="small" color="success" />
                    </Stack>
                  </Box>
                </Stack>

                <Divider sx={{ my: 1.5 }} />

                <Stack spacing={1.5}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Applied Position / Drive:
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">{selectedCandidate.appliedFor}</Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Academic Degree Program:
                    </Typography>
                    <Typography variant="body2">{selectedCandidate.academicBackground}</Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Verified Skills & Technical Competencies:
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" gap={0.5} mt={0.5}>
                      {Array.isArray(selectedCandidate.skills) ? (
                        selectedCandidate.skills.map(s => (
                          <Chip key={s} label={s} size="small" variant="outlined" color="primary" />
                        ))
                      ) : (
                        <Chip label={selectedCandidate.skills} size="small" variant="outlined" color="primary" />
                      )}
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Past Co-Curricular Contributions:
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', bgcolor: 'action.hover', p: 1, borderRadius: 1 }}>
                      "{selectedCandidate.pastContributions || 'No previous history recorded.'}"
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Evaluation Score Rating:
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1} mt={0.2}>
                      <Rating value={selectedCandidate.rating || 4.5} precision={0.5} size="small" readOnly />
                      <Typography variant="caption" color="text.secondary">
                        ({selectedCandidate.rating || 4.5} / 5.0)
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>

              {/* Pipeline Action Buttons */}
              <Box p={2} pt={1} bgcolor="background.default" borderTop="1px solid" borderColor="divider">
                <Typography variant="caption" fontWeight="bold" color="text.secondary" display="block" mb={1}>
                  Review & Recruitment Actions:
                </Typography>
                <Stack spacing={1}>
                  <Stack direction="row" spacing={1}>
                    {/* Review Button */}
                    <Tooltip title="Mark application as Under Review">
                      <Button
                        fullWidth
                        variant={selectedCandidate.status === 'Under Review' ? 'contained' : 'outlined'}
                        color="info"
                        startIcon={<VisibilityIcon />}
                        disabled={selectedCandidate.status === 'Under Review'}
                        onClick={() => handleReviewCandidate(selectedCandidate)}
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
                    sx={{ py: 1, fontWeight: 'bold' }}
                  >
                    {selectedCandidate.status === 'Recruited' || selectedCandidate.status === 'Invited' ? 'Recruited to Committee ✓' : 'Recruit Candidate'}
                  </Button>
                </Stack>
              </Box>
            </Card>
          ) : (
            <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
              <Typography color="text.secondary">Select a candidate application to review.</Typography>
            </Paper>
          )}
        </Grid>
      </Grid>

      {/* ── Add Candidate Modal ────────────────────────────────────────────── */}
      <Dialog open={openAddModal} onClose={() => setOpenAddModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight="bold">Add Student Application</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2} pt={1}>
            <TextField
              label="Student Name"
              fullWidth
              value={newApplicant.name}
              onChange={(e) => setNewApplicant({ ...newApplicant, name: e.target.value })}
            />
            <TextField
              label="Student Email"
              fullWidth
              value={newApplicant.email}
              onChange={(e) => setNewApplicant({ ...newApplicant, email: e.target.value })}
            />
            <TextField
              label="Applied Role / Drive"
              fullWidth
              value={newApplicant.appliedFor}
              onChange={(e) => setNewApplicant({ ...newApplicant, appliedFor: e.target.value })}
            />
            <TextField
              label="Academic Background"
              fullWidth
              value={newApplicant.academicBackground}
              onChange={(e) => setNewApplicant({ ...newApplicant, academicBackground: e.target.value })}
            />
            <TextField
              label="Skills (comma separated)"
              fullWidth
              value={newApplicant.skills}
              onChange={(e) => setNewApplicant({ ...newApplicant, skills: e.target.value })}
            />
            <TextField
              label="Past Contributions & Achievements"
              multiline
              rows={2}
              fullWidth
              value={newApplicant.pastContributions}
              onChange={(e) => setNewApplicant({ ...newApplicant, pastContributions: e.target.value })}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAddModal(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateApplicant}>Submit Application</Button>
        </DialogActions>
      </Dialog>

      {/* Feedback Snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackSeverity} onClose={() => setSnackOpen(false)}>
          {snackMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
