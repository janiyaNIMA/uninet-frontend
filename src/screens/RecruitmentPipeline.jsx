import { useState, useEffect } from 'react';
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
import { DataGrid } from '@mui/x-data-grid';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

// Fallback Candidate Data
const CANDIDATES = [
  {
    id: 1,
    name: 'Kavindi Bandara',
    email: 'kavindi@wusl.ac.lk',
    initials: 'KB',
    badgeLevel: 'Gold',
    points: 620,
    matchScore: 96,
    appliedFor: 'HackElite 2026 OC Lead',
    type: 'applicant',
    academicBackground: 'BSc Hons Computer Science (3rd Year)',
    skills: ['Full-Stack Dev', 'Event Management', 'UI/UX'],
    pastContributions: 'Sub-committee Lead for PCB Workshop 2025; 4 hackathon wins.',
    rating: 5,
    status: 'Pending',
  },
  {
    id: 2,
    name: 'Sahan Perera',
    email: 'sahan@wusl.ac.lk',
    initials: 'SP',
    badgeLevel: 'Silver',
    points: 410,
    matchScore: 92,
    appliedFor: 'HackElite 2026 Logistics OC',
    type: 'applicant',
    academicBackground: 'BSc Industrial Management (2nd Year)',
    skills: ['Logistics', 'Budgeting', 'Vendor Relations'],
    pastContributions: 'Coordinator for Sports Meet 2025; Active E-Club member.',
    rating: 4.5,
    status: 'Pending',
  },
  {
    id: 3,
    name: 'Dilini Wickramasinghe',
    email: 'dilini@wusl.ac.lk',
    initials: 'DW',
    badgeLevel: 'Platinum',
    points: 890,
    matchScore: 98,
    appliedFor: 'IEEE CS Vice Chair',
    type: 'ai_suggested',
    academicBackground: 'BSc Hons Software Engineering (3rd Year)',
    skills: ['Cloud Architecture', 'AI/ML', 'Team Leadership'],
    pastContributions: 'FOSS Community Lead; GSOC Contributor; WIE Senior Ambassador.',
    rating: 5,
    status: 'Pending',
  },
  {
    id: 4,
    name: 'Tharindu Fernando',
    email: 'tharindu@wusl.ac.lk',
    initials: 'TF',
    badgeLevel: 'Bronze',
    points: 220,
    matchScore: 78,
    appliedFor: 'HackElite 2026 Design OC',
    type: 'applicant',
    academicBackground: 'BSc Applied Sciences (1st Year)',
    skills: ['Graphic Design', 'Figma', 'Video Editing'],
    pastContributions: 'Created promotional flyers for IEEE CS Bootcamp.',
    rating: 4,
    status: 'Pending',
  },
  {
    id: 5,
    name: 'Nipuni Jayawardena',
    email: 'nipuni@wusl.ac.lk',
    initials: 'NJ',
    badgeLevel: 'Gold',
    points: 580,
    matchScore: 94,
    appliedFor: 'WIE Mentorship OC Lead',
    type: 'ai_suggested',
    academicBackground: 'BSc Hons Computer Science (3rd Year)',
    skills: ['Mentorship', 'Public Speaking', 'Diversity Outreach'],
    pastContributions: 'WIE Leadership Summit Lead Coordinator; Alumnae Liaison.',
    rating: 5,
    status: 'Pending',
  },
];

export default function RecruitmentPipeline() {
  const [tabValue, setTabValue] = useState(0); // 0: All Candidates, 1: Direct Applicants, 2: AI-Matched Suggestions
  const [candidatesState, setCandidatesState] = useState(CANDIDATES);
  const [selectedCandidate, setSelectedCandidate] = useState(CANDIDATES[0]);
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await fetch('/api/v1/recruitment/candidates');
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
    if (tabValue === 1) return c.type === 'applicant';
    if (tabValue === 2) return c.type === 'ai_suggested';
    return true;
  });

  const handleDispatchInvite = async (candidate) => {
    setCandidatesState(prev =>
      prev.map(c => (c.id === candidate.id ? { ...c, status: 'Invited' } : c))
    );
    if (selectedCandidate && selectedCandidate.id === candidate.id) {
      setSelectedCandidate(prev => ({ ...prev, status: 'Invited' }));
    }

    try {
      await fetch(`/api/v1/recruitment/candidates/${candidate.id}/dispatch-invite`, {
        method: 'POST',
      });
    } catch (err) {
      console.error('Error dispatching invite:', err);
    }
    setSnackMsg(`Recruitment invitation dispatched to ${candidate.name} (${candidate.email})!`);
    setSnackOpen(true);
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
      headerName: 'Badge Level',
      width: 130,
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
      width: 140,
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
      width: 130,
      renderCell: (params) => <Rating value={params.value} precision={0.5} size="small" readOnly />,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={params.value === 'Invited' ? 'success' : 'default'}
          size="small"
        />
      ),
    },
  ];

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Automated Committee Recruitment Pipeline
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        AI-matched student talent suggestions and one-click recruitment dispatch system for OC and ExCom drives.
      </Typography>

      {/* ── Tabs Filter ───────────────────────────────────────────────────── */}
      <Paper variant="outlined" sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, val) => setTabValue(val)}
          indicatorColor="primary"
          textColor="primary"
        >
          <Tab label={`All Candidates (${candidatesState.length})`} />
          <Tab label={`Direct Applicants (${candidatesState.filter(c => c.type === 'applicant').length})`} />
          <Tab
            label={
              <Stack direction="row" alignItems="center" spacing={0.5}>
                <AutoAwesomeIcon fontSize="small" color="secondary" />
                <span>AI-Matched Suggestions ({candidatesState.filter(c => c.type === 'ai_suggested').length})</span>
              </Stack>
            }
          />
        </Tabs>
      </Paper>

      {/* ── DataGrid & Candidate Review Card Layout ──────────────────────── */}
      <Grid container spacing={3}>
        {/* Left: Applicant & AI Candidates DataGrid */}
        <Grid item xs={12} lg={7}>
          <Paper variant="outlined" sx={{ height: 480, width: '100%' }}>
            <DataGrid
              rows={filteredCandidates}
              columns={columns}
              pageSize={5}
              rowsPerPageOptions={[5]}
              disableSelectionOnClick
              onRowClick={(params) => setSelectedCandidate(params.row)}
              sx={{ border: 'none' }}
            />
          </Paper>
        </Grid>

        {/* Right: Candidate Review Card & One-Click Dispatch ──────────────── */}
        <Grid item xs={12} lg={5}>
          {selectedCandidate ? (
            <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flex: 1 }}>
                <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                  <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main', fontSize: 22, fontWeight: 'bold' }}>
                    {selectedCandidate.initials}
                  </Avatar>
                  <Box flex={1}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {selectedCandidate.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block">
                      {selectedCandidate.email}
                    </Typography>
                    <Stack direction="row" spacing={1} mt={0.5}>
                      <Chip label={`${selectedCandidate.badgeLevel} Tier`} size="small" color="warning" />
                      <Chip label={`${selectedCandidate.matchScore}% Match`} size="small" color="success" />
                    </Stack>
                  </Box>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Stack spacing={1.5}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Target Role / Drive:
                    </Typography>
                    <Typography variant="body2">{selectedCandidate.appliedFor}</Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Academic Background:
                    </Typography>
                    <Typography variant="body2">{selectedCandidate.academicBackground}</Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Skills & Competencies:
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" gap={0.5} mt={0.5}>
                      {selectedCandidate.skills.map(s => (
                        <Chip key={s} label={s} size="small" variant="outlined" color="primary" />
                      ))}
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                      Past Contributions & History:
                    </Typography>
                    <Typography variant="body2">{selectedCandidate.pastContributions}</Typography>
                  </Box>
                </Stack>
              </CardContent>

              <Box p={2} pt={0}>
                <Button
                  fullWidth
                  variant="contained"
                  color={selectedCandidate.status === 'Invited' ? 'success' : 'primary'}
                  startIcon={selectedCandidate.status === 'Invited' ? <CheckCircleIcon /> : <SendIcon />}
                  disabled={selectedCandidate.status === 'Invited'}
                  onClick={() => handleDispatchInvite(selectedCandidate)}
                >
                  {selectedCandidate.status === 'Invited' ? 'Invitation Dispatched ✓' : 'One-Click Dispatch Invite'}
                </Button>
              </Box>
            </Card>
          ) : (
            <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
              <Typography color="text.secondary">Select a candidate from the table to review.</Typography>
            </Paper>
          )}
        </Grid>
      </Grid>

      {/* Feedback Snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSnackOpen(false)}>
          {snackMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
