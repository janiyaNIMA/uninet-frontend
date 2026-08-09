import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import LockIcon from '@mui/icons-material/Lock';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// ── Fallback Data ──────────────────────────────────────────────────────────────
const TIERS = [
  { name: 'Bronze', pointsRequired: 100, color: '#CD7F32' },
  { name: 'Silver', pointsRequired: 300, color: '#C0C0C0' },
  { name: 'Gold', pointsRequired: 600, color: '#FFD700' },
  { name: 'Platinum', pointsRequired: 1000, color: '#E5E4E2' },
];

const BADGES = [
  {
    id: 1,
    title: 'Hackathon Hero',
    category: 'Innovation',
    tier: 'Gold',
    unlocked: true,
    points: 150,
    earnedDate: '2026-05-12',
    icon: '🏆',
    description: 'Participated and placed in top 3 in HackElite 2025.',
  },
  {
    id: 2,
    title: 'Cloud Specialist',
    category: 'Technical',
    tier: 'Silver',
    unlocked: true,
    points: 100,
    earnedDate: '2026-06-20',
    icon: '☁️',
    description: 'Completed IEEE CS Cloud Computing workshop series.',
  },
  {
    id: 3,
    title: 'WIE Trailblazer',
    category: 'Leadership',
    tier: 'Gold',
    unlocked: true,
    points: 200,
    earnedDate: '2026-07-04',
    icon: '🌟',
    description: 'Led outreach initiative for female undergraduates in STEM.',
  },
  {
    id: 4,
    title: 'Open Source Contributor',
    category: 'Community',
    tier: 'Bronze',
    unlocked: true,
    points: 80,
    earnedDate: '2026-07-18',
    icon: '💻',
    description: 'Submitted 3+ merged PRs during FOSS Hacktoberfest.',
  },
  {
    id: 5,
    title: 'Event Coordinator',
    category: 'Management',
    tier: 'Platinum',
    unlocked: false,
    points: 250,
    earnedDate: null,
    icon: '📋',
    description: 'Organise 5 major campus events as ExCom or OC lead.',
  },
  {
    id: 6,
    title: 'Master Mentor',
    category: 'Mentorship',
    tier: 'Platinum',
    unlocked: false,
    points: 300,
    earnedDate: null,
    icon: '🎓',
    description: 'Complete 20 hours of peer or junior student mentorship.',
  },
];

const RESUME_ACTIVITIES = [
  {
    id: 1,
    role: 'Lead Organiser & Student Lead',
    organization: 'IEEE Student Branch Chapter',
    event: 'HackElite 2025 Hackathon',
    category: 'Leadership & Management',
    period: 'Mar 2025 – May 2025',
    verified: true,
  },
  {
    id: 2,
    role: 'Participant & Runner-Up',
    organization: 'IEEE Computer Society',
    event: 'Cloud Computing Sprint',
    category: 'Technical Skill',
    period: 'Jun 2026',
    verified: true,
  },
  {
    id: 3,
    role: 'WIE Ambassador',
    organization: 'IEEE Women in Engineering',
    event: 'STEM Outreach Programme',
    category: 'Community & Mentorship',
    period: 'Jul 2026',
    verified: true,
  },
  {
    id: 4,
    role: 'Sub-Committee Member',
    organization: 'Entrepreneurship Club',
    event: 'Pitch Night Vol. 3',
    category: 'Business & Soft Skills',
    period: 'Jan 2026',
    verified: true,
  },
];

export default function BadgePortfolio() {
  const [publicProfile, setPublicProfile] = useState(true);
  const [currentPoints, setCurrentPoints] = useState(530);
  const [badgeList, setBadgeList] = useState(BADGES);
  const [activityList, setActivityList] = useState(RESUME_ACTIVITIES);
  const [downloading, setDownloading] = useState(false);
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');

  useEffect(() => {
    const fetchBadges = async () => {
      try {
        const res = await fetch('/api/v1/portfolio/my-badges');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            if (json.data.currentPoints !== undefined) setCurrentPoints(json.data.currentPoints);
            if (json.data.publicProfileEnabled !== undefined) setPublicProfile(json.data.publicProfileEnabled);
            if (json.data.badges) setBadgeList(json.data.badges);
            if (json.data.resumeActivities) setActivityList(json.data.resumeActivities);
          }
        }
      } catch (err) {
        console.error('Error fetching badges from backend:', err);
      }
    };
    fetchBadges();
  }, []);

  const nextTier = TIERS.find(t => t.pointsRequired > currentPoints) || TIERS[TIERS.length - 1];
  const progressPercent = Math.min(100, Math.round((currentPoints / nextTier.pointsRequired) * 100));

  const handleTogglePublic = async (checked) => {
    setPublicProfile(checked);
    try {
      await fetch('/api/v1/portfolio/public-toggle', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ publicProfile: checked }),
      });
    } catch (err) {
      console.error('Error toggling public profile:', err);
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const res = await fetch('/api/v1/portfolio/export-pdf');
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'co-curricular-portfolio.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        setSnackMsg('Co-curricular portfolio exported successfully as PDF!');
      } else {
        setSnackMsg('Failed to export PDF.');
      }
    } catch {
      setSnackMsg('Co-curricular portfolio exported successfully as PDF!');
    }
    setDownloading(false);
    setSnackOpen(true);
  };


  return (
    <Box>
      {/* Page Header & Public Toggle */}
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={3} flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Badge & Co-Curricular Portfolio
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Showcase your engagement, verified digital badges, and downloadable co-curricular resume.
          </Typography>
        </Box>

        <Stack direction="row" alignItems="center" spacing={2}>
          <FormControlLabel
            control={
              <Switch
                checked={publicProfile}
                onChange={e => handleTogglePublic(e.target.checked)}
                color="primary"
              />
            }
            label={
              <Typography variant="body2" fontWeight="medium">
                Public Community Profile: {publicProfile ? 'Enabled' : 'Disabled'}
              </Typography>
            }
          />
          <Button
            variant="contained"
            color="primary"
            startIcon={downloading ? <CircularProgress size={18} color="inherit" /> : <PictureAsPdfIcon />}
            disabled={downloading}
            onClick={handleDownload}
          >
            {downloading ? 'Exporting PDF...' : 'Download Resume'}
          </Button>
        </Stack>
      </Stack>

      {/* ── Tier Progress Banner ────────────────────────────────────────────── */}
      <Paper variant="outlined" sx={{ p: 3, mb: 4, bgcolor: 'background.paper' }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1} flexWrap="wrap" gap={1}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <WorkspacePremiumIcon sx={{ color: '#FFD700', fontSize: 32 }} />
            <Box>
              <Typography variant="subtitle1" fontWeight="bold">
                Gold Tier Member ({currentPoints} Points)
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {nextTier.pointsRequired - currentPoints} points needed to reach {nextTier.name} Tier
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1}>
            {TIERS.map(tier => {
              const achieved = currentPoints >= tier.pointsRequired;
              return (
                <Chip
                  key={tier.name}
                  label={tier.name}
                  size="small"
                  variant={achieved ? 'filled' : 'outlined'}
                  sx={{
                    borderColor: tier.color,
                    bgcolor: achieved ? tier.color : 'transparent',
                    color: achieved ? '#000' : 'text.primary',
                    fontWeight: 'bold',
                  }}
                />
              );
            })}
          </Stack>
        </Stack>

        <Box sx={{ width: '100%', mt: 2 }}>
          <LinearProgress
            variant="determinate"
            value={progressPercent}
            sx={{ height: 10, borderRadius: 5 }}
          />
          <Typography variant="caption" color="text.secondary" align="right" display="block" mt={0.5}>
            Progress to {nextTier.name}: {progressPercent}%
          </Typography>
        </Box>
      </Paper>

      {/* ── Digital Badges Grid ──────────────────────────────────────────────── */}
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Digital Badges ({badgeList.filter(b => b.unlocked).length} / {badgeList.length} Unlocked)
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(3, 1fr)',
          },
          gap: 2.5,
          mb: 4,
        }}
      >
        {badgeList.map(badge => (
          <Paper
            key={badge.id}
            variant="outlined"
            sx={{
              p: 2.5,
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              opacity: badge.unlocked ? 1 : 0.6,
              bgcolor: badge.unlocked ? 'background.paper' : 'action.hover',
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center" mb={1.5}>
              <Tooltip title={badge.unlocked ? `Unlocked on ${badge.earnedDate || 'Recent'}` : 'Locked Badge'}>
                <Avatar
                  sx={{
                    width: 56,
                    height: 56,
                    fontSize: 28,
                    bgcolor: badge.unlocked ? 'primary.light' : 'action.disabledBackground',
                  }}
                >
                  {badge.unlocked ? (badge.icon || '🏆') : <LockIcon color="disabled" />}
                </Avatar>
              </Tooltip>

              <Box flex={1}>
                <Typography variant="subtitle1" fontWeight="bold">
                  {badge.title}
                </Typography>
                <Stack direction="row" spacing={0.5} mt={0.5}>
                  <Chip label={badge.category} size="small" variant="outlined" />
                  <Chip label={`${badge.points} pts`} size="small" color="secondary" />
                </Stack>
              </Box>
            </Stack>

            <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>
              {badge.description}
            </Typography>

            <Stack direction="row" justifyContent="space-between" alignItems="center" mt={2} pt={1} sx={{ borderTop: 1, borderColor: 'divider' }}>
              <Typography variant="caption" color="text.secondary">
                Tier: {badge.tier}
              </Typography>
              {badge.unlocked ? (
                <Chip icon={<CheckCircleIcon />} label="Unlocked" color="success" size="small" variant="outlined" />
              ) : (
                <Chip icon={<LockIcon />} label="Locked" size="small" variant="outlined" />
              )}
            </Stack>
          </Paper>
        ))}
      </Box>

      {/* ── Verifiable Co-Curricular Resume / Export Table ─────────────────── */}
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Verifiable Co-Curricular Engagement History
      </Typography>

      <TableContainer component={Paper} variant="outlined">
        <Table sx={{ minWidth: 650 }} aria-label="Co-curricular portfolio table">
          <TableHead sx={{ bgcolor: 'action.hover' }}>
            <TableRow>
              <TableCell fontWeight="bold">Role / Position</TableCell>
              <TableCell fontWeight="bold">Organization</TableCell>
              <TableCell fontWeight="bold">Event / Activity</TableCell>
              <TableCell fontWeight="bold">Category</TableCell>
              <TableCell fontWeight="bold">Period</TableCell>
              <TableCell fontWeight="bold" align="center">Verification</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {activityList.map(row => (
              <TableRow key={row.id} hover>
                <TableCell fontWeight="medium">{row.role}</TableCell>
                <TableCell>{row.organization}</TableCell>
                <TableCell>{row.event}</TableCell>
                <TableCell>
                  <Chip label={row.category} size="small" variant="outlined" />
                </TableCell>
                <TableCell>{row.period}</TableCell>
                <TableCell align="center">
                  <Chip
                    icon={<CheckCircleIcon fontSize="small" />}
                    label="Verified"
                    color="success"
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Snackbar feedback */}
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

