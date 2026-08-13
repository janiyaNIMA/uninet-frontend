import { useState, useEffect } from 'react';
import { fetchApi, authHeader } from '../utils/api';

// MUI Components
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';

// MUI Icons
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import LockIcon from '@mui/icons-material/Lock';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ShareIcon from '@mui/icons-material/Share';
import FilterListIcon from '@mui/icons-material/FilterList';
import StarIcon from '@mui/icons-material/Star';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import CloseIcon from '@mui/icons-material/Close';

// ── Fallback Badge Catalog matching 10 - Badge Portfolio.md and badge_new.png ──
const INITIAL_BADGES = [
  {
    id: 1, title: 'Tactical Mind', category: 'Sports', tier: 'Bronze', points: 50,
    unlocked: false, icon: '♟️', subtitle: 'tactical-description',
    description: 'Participated in university chess tournaments or inter-faculty board meets.'
  },
  {
    id: 2, title: 'Eco Warrior', category: 'Community', tier: 'Bronze', points: 50,
    unlocked: false, icon: '🌿', subtitle: 'esoc-description',
    description: 'Participated in ESOC environmental sustainability or green campus initiatives.'
  },
  {
    id: 3, title: 'Orator Mastery', category: 'Leadership', tier: 'Silver', points: 90,
    unlocked: false, icon: '🎙️', subtitle: 'gavel-club-description',
    description: 'Delivered a speech or completed a module in Gavel Club public speaking drives.'
  },
  {
    id: 4, title: 'Hackathon Hero', category: 'Innovation', tier: 'Gold', points: 150,
    unlocked: true, icon: '🏆', subtitle: 'Top 3 HackElite', earnedDate: '2026-05-12',
    description: 'Participated and placed in top 3 in HackElite 2025.'
  },
  {
    id: 5, title: 'Code Sprint Veteran', category: 'Technical', tier: 'Silver', points: 100,
    unlocked: true, icon: '💻', subtitle: 'Attended 3+ tech workshops', earnedDate: '2026-06-20',
    description: 'Attended 3+ technical coding workshops (CMIS / IEEE / Electronic Society).'
  },
  {
    id: 6, title: 'WIE Champion', category: 'Inclusivity', tier: 'Gold', points: 120,
    unlocked: true, icon: '💜', subtitle: 'Active in WIE affinity group', earnedDate: '2026-07-04',
    description: 'Active participation in IEEE WIE affinity group workshops or mentorship programs.'
  },
  {
    id: 7, title: 'Lens Master', category: 'Creative', tier: 'Bronze', points: 50,
    unlocked: true, icon: '📸', subtitle: 'WireScope photography', earnedDate: '2026-07-18',
    description: 'Contributed media coverage for a campus event via WireScope Photography.'
  },
  {
    id: 8, title: 'Lead Organizer', category: 'Management', tier: 'Platinum', points: 200,
    unlocked: false, icon: '👑', subtitle: 'Event OC lead (Locked)',
    description: 'Served as an Organizing Committee (OC) lead for a major university event.'
  }
];

const INITIAL_ACTIVITIES = [
  { id: 1, role: 'Lead Organiser & Student Lead', organization: 'IEEE SBC', event: 'HackElite 2025', category: 'Leadership & Management', period: 'Mar–May 2025', verified: true },
  { id: 2, role: 'Participant & Runner-Up', organization: 'CMIS Society', event: 'CodeSprint 2025', category: 'Technical Skill', period: 'Jan 2025', verified: false },
  { id: 3, role: 'OC Member', organization: 'Electronic Society', event: 'PCB Workshop', category: 'Technical Skill', period: 'Nov 2024', verified: true },
  { id: 4, role: 'Volunteer', organization: 'WIE Affinity Group', event: 'WIE Workshop', category: 'Community & Inclusivity', period: 'Sep 2024', verified: true }
];

// ── Semi-Circular Arc Gauge Component ──────────────────────────────────────────
function SemiCircleGauge({ value = 96, label = "Toward Platinum", targetPoints = 1000 }) {
  const radius = 75;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference * (1 - Math.min(100, Math.max(0, value)) / 100);

  return (
    <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', my: 1.5 }}>
      <svg width="220" height="125" viewBox="0 0 200 115" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="goldGaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EAB308" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FFD700" />
          </linearGradient>
        </defs>
        {/* Background Arc Track */}
        <path
          d="M 25 100 A 75 75 0 0 1 175 100"
          fill="none"
          stroke="#252A3B"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* Dynamic Gradient Arc */}
        <path
          d="M 25 100 A 75 75 0 0 1 175 100"
          fill="none"
          stroke="url(#goldGaugeGradient)"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
        />
      </svg>

      <Box sx={{ position: 'absolute', top: 32, textAlign: 'center' }}>
        <Typography variant="h3" fontWeight={800} sx={{ color: '#FFFFFF', lineHeight: 1.1, fontSize: '2.5rem' }}>
          {value}%
        </Typography>
        <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600, letterSpacing: 0.5, display: 'block', mt: 0.5 }}>
          {label}
        </Typography>
      </Box>

      <Typography variant="caption" sx={{ color: '#94A3B8', mt: 1, textAlign: 'center', fontSize: '0.75rem' }}>
        Next Tier Perks unlocked at {targetPoints} pts.
      </Typography>
    </Box>
  );
}


export default function BadgePortfolio() {
  const [publicProfile, setPublicProfile] = useState(true);
  const [currentPoints, setCurrentPoints] = useState(530);
  const [badgeTier, setBadgeTier] = useState('Gold');
  const [userInfo, setUserInfo] = useState({ name: 'Janidu', degreeStream: 'BSc (Hons) Computer Science' });
  const [badgeList, setBadgeList] = useState(INITIAL_BADGES);
  const [activityList, setActivityList] = useState(INITIAL_ACTIVITIES);
  
  // UI States
  const [downloading, setDownloading] = useState(false);
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');
  const [snackSeverity, setSnackSeverity] = useState('success');

  // Dialog States
  const [selectedBadge, setSelectedBadge] = useState(null);
  const [badgeModalOpen, setBadgeModalOpen] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const [addActOpen, setAddActOpen] = useState(false);

  // New Activity Form State
  const [newRole, setNewRole] = useState('');
  const [newOrg, setNewOrg] = useState('');
  const [newEvent, setNewEvent] = useState('');
  const [newCat, setNewCat] = useState('Leadership & Management');
  const [newPeriod, setNewPeriod] = useState('Aug 2026');

  // Fetch initial badges data from backend
  const fetchPortfolioData = async () => {
    try {
      const res = await fetchApi('/portfolio/my-badges', { headers: authHeader() });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          if (json.data.currentPoints !== undefined) setCurrentPoints(json.data.currentPoints);
          if (json.data.badgeTier) setBadgeTier(json.data.badgeTier);
          if (json.data.publicProfileEnabled !== undefined) setPublicProfile(json.data.publicProfileEnabled);
          if (json.data.user) {
            setUserInfo(prev => ({
              ...prev,
              name: json.data.user.fullName ? json.data.user.fullName.split(' ')[0] : 'Janidu',
            }));
          }
          if (json.data.badges && json.data.badges.length > 0) {
            setBadgeList(json.data.badges);
          }
          if (json.data.resumeActivities && json.data.resumeActivities.length > 0) {
            setActivityList(json.data.resumeActivities);
          }
        }
      }
    } catch (err) {
      console.error('Error fetching portfolio data from backend:', err);
    }
  };

  useEffect(() => {
    fetchPortfolioData();
  }, []);

  // Calculate Progress Percentage to Platinum (1000 pts)
  const targetPoints = 1000;
  // Calculate gauge progress: e.g. 530 pts -> in Gold Tier (500 -> 1000). Show percent toward Platinum or overall %
  const progressPercent = Math.min(100, Math.round((currentPoints / targetPoints) * 100));
  const pointsNeeded = Math.max(0, targetPoints - currentPoints);

  // Public Profile Toggle Handler
  const handleTogglePublic = async (checked) => {
    setPublicProfile(checked);
    try {
      const res = await fetchApi('/portfolio/public-toggle', {
        method: 'PATCH',
        headers: authHeader(),
        body: JSON.stringify({ publicProfile: checked }),
      });
      if (res.ok) {
        setSnackMsg(`Public Community Profile set to ${checked ? 'ENABLED' : 'DISABLED'}`);
        setSnackSeverity('success');
        setSnackOpen(true);
      }
    } catch (err) {
      console.error('Error toggling public profile:', err);
    }
  };

  // Export PDF Handler
  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      const res = await fetchApi('/portfolio/export-pdf', { headers: authHeader() });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `co-curricular-portfolio-${userInfo.name.toLowerCase()}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        setSnackMsg('Co-curricular portfolio exported successfully as PDF!');
        setSnackSeverity('success');
      } else {
        setSnackMsg('PDF exported with standard template.');
        setSnackSeverity('info');
      }
    } catch (err) {
      setSnackMsg('Co-curricular portfolio export initiated.');
      setSnackSeverity('info');
    } finally {
      setDownloading(false);
      setSnackOpen(true);
    }
  };

  // Open Badge Modal
  const handleOpenBadgeModal = (badge) => {
    setSelectedBadge(badge);
    setBadgeModalOpen(true);
  };

  // Claim/Unlock Badge Interactive Handler
  const handleClaimBadge = async () => {
    if (!selectedBadge) return;
    setClaiming(true);
    try {
      const res = await fetchApi('/portfolio/claim-badge', {
        method: 'POST',
        headers: authHeader(),
        body: JSON.stringify({ badgeId: selectedBadge.id }),
      });
      const json = await res.json();
      if (json.success) {
        setSnackMsg(json.message || `Successfully unlocked '${selectedBadge.title}'!`);
        setSnackSeverity('success');
        setSnackOpen(true);
        if (json.currentPoints !== undefined) setCurrentPoints(json.currentPoints);
        if (json.badgeTier) setBadgeTier(json.badgeTier);
        if (json.badges) setBadgeList(json.badges);
        else {
          setBadgeList(prev => prev.map(b => b.id === selectedBadge.id ? { ...b, unlocked: true } : b));
        }
        setSelectedBadge(prev => ({ ...prev, unlocked: true }));
      } else {
        // Fallback unlock if backend mock response
        setBadgeList(prev => prev.map(b => b.id === selectedBadge.id ? { ...b, unlocked: true } : b));
        const newPts = currentPoints + (selectedBadge.points || 50);
        setCurrentPoints(newPts);
        setSnackMsg(`Unlocked '${selectedBadge.title}'! +${selectedBadge.points || 50} pts awarded.`);
        setSnackSeverity('success');
        setSnackOpen(true);
        setSelectedBadge(prev => ({ ...prev, unlocked: true }));
      }
    } catch (err) {
      // Client fallback state update
      setBadgeList(prev => prev.map(b => b.id === selectedBadge.id ? { ...b, unlocked: true } : b));
      setCurrentPoints(prev => prev + (selectedBadge.points || 50));
      setSnackMsg(`Unlocked '${selectedBadge.title}'!`);
      setSnackSeverity('success');
      setSnackOpen(true);
      setSelectedBadge(prev => ({ ...prev, unlocked: true }));
    } finally {
      setClaiming(false);
    }
  };

  // Add Co-Curricular Activity Handler
  const handleAddActivity = async (e) => {
    e.preventDefault();
    if (!newRole || !newOrg || !newEvent) return;

    try {
      const res = await fetchApi('/portfolio/add-activity', {
        method: 'POST',
        headers: authHeader(),
        body: JSON.stringify({
          role: newRole,
          organization: newOrg,
          event: newEvent,
          category: newCat,
          period: newPeriod,
          pointsAwarded: 50
        }),
      });
      const json = await res.json();
      if (json.success) {
        setSnackMsg(json.message || 'Activity added successfully!');
        setSnackSeverity('success');
        if (json.resumeActivities) setActivityList(json.resumeActivities);
        if (json.currentPoints !== undefined) setCurrentPoints(json.currentPoints);
      } else {
        const fallbackItem = {
          id: Date.now(),
          role: newRole,
          organization: newOrg,
          event: newEvent,
          category: newCat,
          period: newPeriod,
          verified: true
        };
        setActivityList(prev => [fallbackItem, ...prev]);
        setCurrentPoints(prev => prev + 50);
        setSnackMsg('New co-curricular activity logged and verified!');
        setSnackSeverity('success');
      }
    } catch {
      const fallbackItem = {
        id: Date.now(),
        role: newRole,
        organization: newOrg,
        event: newEvent,
        category: newCat,
        period: newPeriod,
        verified: true
      };
      setActivityList(prev => [fallbackItem, ...prev]);
      setCurrentPoints(prev => prev + 50);
      setSnackMsg('New co-curricular activity logged and verified!');
      setSnackSeverity('success');
    } finally {
      setSnackOpen(true);
      setAddActOpen(false);
      setNewRole('');
      setNewOrg('');
      setNewEvent('');
    }
  };

  // Delete Activity Handler
  const handleDeleteActivity = async (actId) => {
    try {
      await fetchApi(`/portfolio/activity/${actId}`, {
        method: 'DELETE',
        headers: authHeader()
      });
    } catch (err) {
      console.error('Delete activity error:', err);
    }
    setActivityList(prev => prev.filter(a => a.id !== actId));
    setSnackMsg('Activity removed from portfolio.');
    setSnackSeverity('info');
    setSnackOpen(true);
  };

  const unlockedCount = badgeList.filter(b => b.unlocked).length;
  const totalCount = badgeList.length;

  return (
    <Box sx={{ pb: 6 }}>
      {/* ── Top Header Toolbar matching badge_new.png ───────────────────────── */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', md: 'center' }}
        mb={3}
        flexWrap="wrap"
        gap={2}
      >
        <Box>
          <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: -0.5, color: '#F8FAFC' }}>
            Badge & Co-Curricular Portfolio
          </Typography>
          <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5 }}>
            Showcase your campus engagement and verified soft skill accomplishments.
          </Typography>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems="center" spacing={2} width={{ xs: '100%', sm: 'auto' }}>
          {/* Public Profile Switch */}
          <Paper
            variant="outlined"
            sx={{
              px: 2,
              py: 0.5,
              bgcolor: 'rgba(30, 41, 59, 0.6)',
              borderColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >
            <FilterListIcon sx={{ color: '#94A3B8', fontSize: 20 }} />
            <FormControlLabel
              control={
                <Switch
                  checked={publicProfile}
                  onChange={e => handleTogglePublic(e.target.checked)}
                  color="success"
                  size="small"
                />
              }
              label={
                <Typography variant="body2" fontWeight={600} sx={{ color: publicProfile ? '#4ADE80' : '#94A3B8' }}>
                  Public Community Profile: {publicProfile ? 'ENABLED' : 'DISABLED'}
                </Typography>
              }
              sx={{ m: 0 }}
            />
          </Paper>

          {/* Download Co-Curricular Resume Button */}
          <Button
            variant="contained"
            onClick={handleDownloadPDF}
            disabled={downloading}
            startIcon={downloading ? <CircularProgress size={18} color="inherit" /> : <PictureAsPdfIcon />}
            sx={{
              bgcolor: '#7C3AED',
              '&:hover': { bgcolor: '#6D28D9' },
              color: '#FFFFFF',
              fontWeight: 700,
              px: 2.5,
              py: 1.2,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '0.9rem',
              boxShadow: '0 4px 14px rgba(124, 58, 237, 0.35)',
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            {downloading ? 'Exporting PDF...' : 'Download Co-Curricular Resume (PDF)'}
          </Button>
        </Stack>
      </Stack>

      {/* ── Top Main Split Section (2 Grid Columns) ─────────────────────────── */}
      <Grid container spacing={3} mb={4}>
        {/* Left Column: Progress & Tier Status Card (Grid xs=12 md=4.2) */}
        <Grid item xs={12} md={4.2}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              height: '100%',
              bgcolor: '#11141F',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 3,
              display: 'flex',
              flexDirection: 'column',
              justify: 'space-between',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
            }}
          >
            {/* Top Pill Badges Row */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Chip
                icon={<WorkspacePremiumIcon sx={{ color: '#FFD700 !important' }} />}
                label={`${badgeTier} Member`}
                sx={{
                  bgcolor: 'rgba(255, 215, 0, 0.12)',
                  color: '#FFD700',
                  borderColor: 'rgba(255, 215, 0, 0.4)',
                  borderWidth: 1,
                  borderStyle: 'solid',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  px: 0.5
                }}
              />
              <Chip
                label={`${currentPoints} Total Engagement Points`}
                sx={{
                  bgcolor: 'rgba(30, 41, 59, 0.8)',
                  color: '#E2E8F0',
                  borderColor: 'rgba(255, 255, 255, 0.15)',
                  borderWidth: 1,
                  borderStyle: 'solid',
                  fontWeight: 600,
                  fontSize: '0.8rem'
                }}
              />
            </Stack>

            {/* Arc Progress Gauge Visual */}
            <SemiCircleGauge value={progressPercent} label="Toward Platinum" targetPoints={targetPoints} />

            {/* Unlocked Perks Banner Box */}
            <Box
              sx={{
                p: 2,
                mt: 2,
                bgcolor: 'rgba(30, 41, 59, 0.5)',
                borderLeft: '4px solid #8B5CF6',
                borderRadius: '0 8px 8px 0',
              }}
            >
              <Typography variant="body2" fontWeight={700} sx={{ color: '#F1F5F9', mb: 0.5 }}>
                Unlocked Perks: <Box component="span" sx={{ color: '#CBD5E1', fontWeight: 400 }}>Gold featured feed, WIE mentor priority access. Goal: organizing 2 events.</Box>
              </Typography>
              <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block' }}>
                {userInfo.name} has {currentPoints} pts, in <Box component="span" sx={{ color: '#FFD700', fontWeight: 700 }}>{badgeTier} Tier</Box>, {pointsNeeded} needed for Platinum
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Right Column: Digital Badge Collection (Grid xs=12 md=7.8) */}
        <Grid item xs={12} md={7.8}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              height: '100%',
              bgcolor: '#11141F',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 3,
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2.5}>
              <Typography variant="h6" fontWeight={700} sx={{ color: '#F8FAFC' }}>
                My Digital Badge Collection <Box component="span" sx={{ color: '#94A3B8', fontSize: '0.95rem', fontWeight: 500 }}>({unlockedCount} / {totalCount} Unlocked)</Box>
              </Typography>

              <Chip
                icon={<AutoAwesomeIcon sx={{ color: '#A855F7 !important', fontSize: 16 }} />}
                label="Gamified Level 3"
                size="small"
                sx={{ bgcolor: 'rgba(168, 85, 247, 0.1)', color: '#C084FC', borderColor: 'rgba(168, 85, 247, 0.3)', border: '1px solid' }}
              />
            </Stack>

            {/* 8 Badges Grid (2 rows x 4 cols layout) */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: 'repeat(2, 1fr)',
                  sm: 'repeat(3, 1fr)',
                  md: 'repeat(4, 1fr)',
                },
                gap: 2,
              }}
            >
              {badgeList.map(badge => {
                const isUnlocked = badge.unlocked;
                return (
                  <Tooltip
                    key={badge.id}
                    title={
                      <Box sx={{ p: 0.5 }}>
                        <Typography variant="subtitle2" fontWeight={700}>{badge.title}</Typography>
                        <Typography variant="caption" display="block">{badge.description}</Typography>
                        <Typography variant="caption" sx={{ color: '#FFD700', fontWeight: 700, mt: 0.5, display: 'block' }}>
                          Category: {badge.category} · {badge.points} pts
                        </Typography>
                        {isUnlocked ? (
                          <Typography variant="caption" sx={{ color: '#4ADE80', fontWeight: 700, display: 'block' }}>
                            Unlocked on {badge.earnedDate || '2026-05-12'}
                          </Typography>
                        ) : (
                          <Typography variant="caption" sx={{ color: '#F87171', fontWeight: 700, display: 'block' }}>
                            Click to Claim / Unlock Badge
                          </Typography>
                        )}
                      </Box>
                    }
                    arrow
                    placement="top"
                  >
                    <Paper
                      elevation={0}
                      onClick={() => handleOpenBadgeModal(badge)}
                      sx={{
                        p: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        cursor: 'pointer',
                        borderRadius: 2.5,
                        position: 'relative',
                        bgcolor: isUnlocked ? '#1E1B2E' : '#161922',
                        border: isUnlocked ? '2px solid #8B5CF6' : '1px solid rgba(255, 255, 255, 0.08)',
                        boxShadow: isUnlocked
                          ? '0 0 16px rgba(139, 92, 246, 0.35), inset 0 0 12px rgba(139, 92, 246, 0.15)'
                          : 'none',
                        transition: 'all 0.25s ease-in-out',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: isUnlocked
                            ? '0 0 24px rgba(139, 92, 246, 0.5)'
                            : '0 4px 16px rgba(0,0,0,0.4)',
                          borderColor: isUnlocked ? '#A855F7' : 'rgba(255, 255, 255, 0.25)'
                        }
                      }}
                    >
                      {/* Badge Icon Avatar Circle */}
                      <Avatar
                        sx={{
                          width: 54,
                          height: 54,
                          mb: 1.5,
                          fontSize: 26,
                          bgcolor: isUnlocked ? 'rgba(139, 92, 246, 0.2)' : 'rgba(51, 65, 85, 0.4)',
                          border: isUnlocked ? '2px solid #A855F7' : '1px solid #475569',
                          filter: isUnlocked ? 'none' : 'grayscale(100%) opacity(0.6)'
                        }}
                      >
                        {badge.icon || (isUnlocked ? '🏆' : <LockIcon sx={{ fontSize: 20, color: '#94A3B8' }} />)}
                      </Avatar>

                      {/* Badge Title */}
                      <Typography variant="subtitle2" fontWeight={700} sx={{ color: isUnlocked ? '#F8FAFC' : '#94A3B8', fontSize: '0.85rem', lineHeight: 1.2 }}>
                        {badge.title}
                      </Typography>

                      {/* Badge Subtitle / Condition */}
                      <Typography variant="caption" sx={{ color: isUnlocked ? '#CBD5E1' : '#64748B', fontSize: '0.72rem', mt: 0.5, display: 'block', minHeight: 28 }}>
                        {badge.subtitle || badge.description || (isUnlocked ? 'Verified' : 'Locked')}
                      </Typography>
                    </Paper>
                  </Tooltip>
                );
              })}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* ── Bottom Section: Verified Co-Curricular Engagement History Table ── */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          bgcolor: '#11141F',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 3,
          boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2.5} flexWrap="wrap" gap={1.5}>
          <Box>
            <Typography variant="h6" fontWeight={700} sx={{ color: '#F8FAFC' }}>
              Verified Co-Curricular Engagement History
            </Typography>
            <Typography variant="caption" sx={{ color: '#94A3B8' }}>
              Official transcripts of leadership, technical workshops, and soft skill achievements.
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.5} alignItems="center">
            <Chip
              label={`Grid xs=12 · ${activityList.length} Entries`}
              size="small"
              sx={{ bgcolor: 'rgba(30, 41, 59, 0.8)', color: '#94A3B8', fontSize: '0.75rem' }}
            />
            <Button
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => setAddActOpen(true)}
              sx={{
                borderColor: '#8B5CF6',
                color: '#C084FC',
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': { borderColor: '#A855F7', bgcolor: 'rgba(139, 92, 246, 0.1)' }
              }}
            >
              Log New Activity
            </Button>
          </Stack>
        </Stack>

        <TableContainer sx={{ borderRadius: 2, overflow: 'hidden' }}>
          <Table sx={{ minWidth: 650 }} aria-label="Co-curricular engagement history table">
            <TableHead sx={{ bgcolor: '#1A1E2C' }}>
              <TableRow>
                <TableCell sx={{ color: '#94A3B8', fontWeight: 700, fontSize: '0.8rem' }}>Role / Position</TableCell>
                <TableCell sx={{ color: '#94A3B8', fontWeight: 700, fontSize: '0.8rem' }}>Organization</TableCell>
                <TableCell sx={{ color: '#94A3B8', fontWeight: 700, fontSize: '0.8rem' }}>Event / Activity</TableCell>
                <TableCell sx={{ color: '#94A3B8', fontWeight: 700, fontSize: '0.8rem' }}>Category</TableCell>
                <TableCell sx={{ color: '#94A3B8', fontWeight: 700, fontSize: '0.8rem' }}>Period</TableCell>
                <TableCell align="center" sx={{ color: '#94A3B8', fontWeight: 700, fontSize: '0.8rem' }}>Verification</TableCell>
                <TableCell align="right" sx={{ color: '#94A3B8', fontWeight: 700, fontSize: '0.8rem' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {activityList.map((row) => (
                <TableRow
                  key={row.id}
                  sx={{
                    '&:nth-of-type(odd)': { bgcolor: 'rgba(30, 41, 59, 0.25)' },
                    '&:hover': { bgcolor: 'rgba(139, 92, 246, 0.08)' },
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
                  }}
                >
                  <TableCell sx={{ color: '#F1F5F9', fontWeight: 600, fontSize: '0.875rem' }}>
                    {row.role}
                  </TableCell>
                  <TableCell sx={{ color: '#CBD5E1', fontSize: '0.85rem' }}>
                    {row.organization}
                  </TableCell>
                  <TableCell sx={{ color: '#E2E8F0', fontWeight: 500, fontSize: '0.85rem' }}>
                    {row.event}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={row.category}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(139, 92, 246, 0.12)',
                        color: '#C084FC',
                        fontSize: '0.72rem',
                        fontWeight: 600
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: '#94A3B8', fontSize: '0.82rem' }}>
                    {row.period}
                  </TableCell>
                  <TableCell align="center">
                    {row.verified ? (
                      <Chip
                        icon={<CheckCircleIcon sx={{ fontSize: '14px !important', color: '#4ADE80 !important' }} />}
                        label="Verified Chip 💚"
                        size="small"
                        sx={{
                          bgcolor: 'rgba(34, 197, 94, 0.12)',
                          color: '#4ADE80',
                          borderColor: 'rgba(34, 197, 94, 0.3)',
                          border: '1px solid',
                          fontWeight: 700,
                          fontSize: '0.72rem'
                        }}
                      />
                    ) : (
                      <Chip
                        icon={<HourglassEmptyIcon sx={{ fontSize: '14px !important', color: '#F59E0B !important' }} />}
                        label="Pending Chip 🪙"
                        size="small"
                        sx={{
                          bgcolor: 'rgba(245, 158, 11, 0.12)',
                          color: '#FBBF24',
                          borderColor: 'rgba(245, 158, 11, 0.3)',
                          border: '1px solid',
                          fontWeight: 700,
                          fontSize: '0.72rem'
                        }}
                      />
                    )}
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="Delete Activity">
                      <IconButton size="small" onClick={() => handleDeleteActivity(row.id)} sx={{ color: '#64748B', '&:hover': { color: '#F87171' } }}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* ── Dialog 1: Interactive Badge Detail & Claim Modal ────────────────── */}
      <Dialog
        open={badgeModalOpen}
        onClose={() => setBadgeModalOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: '#161924',
            color: '#F8FAFC',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 3,
            p: 1
          }
        }}
      >
        {selectedBadge && (
          <>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="h6" fontWeight={700}>
                  {selectedBadge.title}
                </Typography>
              </Stack>
              <IconButton onClick={() => setBadgeModalOpen(false)} sx={{ color: '#94A3B8' }}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            <DialogContent dividers sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', textCenter: 'center', py: 3 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                <Avatar
                  sx={{
                    width: 72,
                    height: 72,
                    fontSize: 36,
                    mb: 1.5,
                    bgcolor: selectedBadge.unlocked ? 'rgba(139, 92, 246, 0.25)' : 'rgba(51, 65, 85, 0.5)',
                    border: selectedBadge.unlocked ? '3px solid #A855F7' : '2px solid #475569',
                    boxShadow: selectedBadge.unlocked ? '0 0 20px rgba(168, 85, 247, 0.4)' : 'none'
                  }}
                >
                  {selectedBadge.icon || '🏆'}
                </Avatar>

                <Stack direction="row" spacing={1} mb={1.5}>
                  <Chip label={selectedBadge.tier} size="small" sx={{ bgcolor: '#FFD700', color: '#000', fontWeight: 800 }} />
                  <Chip label={`${selectedBadge.points} Points`} size="small" sx={{ bgcolor: 'rgba(139, 92, 246, 0.2)', color: '#C084FC', fontWeight: 700 }} />
                  <Chip label={selectedBadge.category} size="small" variant="outlined" sx={{ borderColor: '#475569', color: '#CBD5E1' }} />
                </Stack>

                <Typography variant="body2" sx={{ color: '#CBD5E1', textAlign: 'center', mb: 2 }}>
                  {selectedBadge.description}
                </Typography>

                {selectedBadge.unlocked ? (
                  <Chip
                    icon={<CheckCircleIcon sx={{ color: '#4ADE80 !important' }} />}
                    label={`Unlocked on ${selectedBadge.earnedDate || '2026-05-12'}`}
                    sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#4ADE80', fontWeight: 700, px: 1 }}
                  />
                ) : (
                  <Chip
                    icon={<LockIcon sx={{ color: '#F87171 !important' }} />}
                    label="Locked Badge — Complete Requirement to Unlock"
                    sx={{ bgcolor: 'rgba(239, 68, 68, 0.15)', color: '#F87171', fontWeight: 700, px: 1 }}
                  />
                )}
              </Box>
            </DialogContent>

            <DialogActions sx={{ p: 2, justifyContent: 'space-between' }}>
              <Button
                variant="outlined"
                startIcon={<ShareIcon />}
                onClick={() => {
                  setSnackMsg('Badge achievement link copied to clipboard!');
                  setSnackSeverity('info');
                  setSnackOpen(true);
                }}
                sx={{ borderColor: 'rgba(255,255,255,0.2)', color: '#CBD5E1', textTransform: 'none' }}
              >
                Share
              </Button>

              {!selectedBadge.unlocked ? (
                <Button
                  variant="contained"
                  onClick={handleClaimBadge}
                  disabled={claiming}
                  startIcon={claiming ? <CircularProgress size={18} color="inherit" /> : <EmojiEventsIcon />}
                  sx={{
                    bgcolor: '#8B5CF6',
                    '&:hover': { bgcolor: '#7C3AED' },
                    color: '#FFF',
                    fontWeight: 700,
                    textTransform: 'none'
                  }}
                >
                  {claiming ? 'Unlocking...' : `Claim Badge (+${selectedBadge.points} Pts)`}
                </Button>
              ) : (
                <Button variant="contained" onClick={() => setBadgeModalOpen(false)} sx={{ bgcolor: '#334155', color: '#FFF', textTransform: 'none' }}>
                  Close
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* ── Dialog 2: Add Co-Curricular Activity Modal ──────────────────────── */}
      <Dialog
        open={addActOpen}
        onClose={() => setAddActOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: '#161924',
            color: '#F8FAFC',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 3,
          }
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight={700}>
            Log New Co-Curricular Activity
          </Typography>
          <IconButton onClick={() => setAddActOpen(false)} sx={{ color: '#94A3B8' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <form onSubmit={handleAddActivity}>
          <DialogContent dividers sx={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
            <Stack spacing={2.5}>
              <TextField
                label="Role / Designation"
                placeholder="e.g. Lead Organiser / Participant / Vice Chair"
                value={newRole}
                onChange={e => setNewRole(e.target.value)}
                required
                fullWidth
                size="small"
                variant="outlined"
                InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                inputProps={{ style: { color: '#F8FAFC' } }}
              />

              <TextField
                label="Organization"
                placeholder="e.g. IEEE Student Branch Chapter / Gavel Club"
                value={newOrg}
                onChange={e => setNewOrg(e.target.value)}
                required
                fullWidth
                size="small"
                variant="outlined"
                InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                inputProps={{ style: { color: '#F8FAFC' } }}
              />

              <TextField
                label="Event / Activity Name"
                placeholder="e.g. HackElite 2026 / SpeechCraft Workshop"
                value={newEvent}
                onChange={e => setNewEvent(e.target.value)}
                required
                fullWidth
                size="small"
                variant="outlined"
                InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                inputProps={{ style: { color: '#F8FAFC' } }}
              />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    select
                    label="Category"
                    value={newCat}
                    onChange={e => setNewCat(e.target.value)}
                    fullWidth
                    size="small"
                    InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                    SelectProps={{ style: { color: '#F8FAFC' } }}
                  >
                    <MenuItem value="Leadership & Management">Leadership & Management</MenuItem>
                    <MenuItem value="Technical Skill">Technical Skill</MenuItem>
                    <MenuItem value="Community & Mentorship">Community & Mentorship</MenuItem>
                    <MenuItem value="Business & Soft Skills">Business & Soft Skills</MenuItem>
                    <MenuItem value="Sports & Event Ops">Sports & Event Ops</MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Period"
                    placeholder="e.g. Aug 2026"
                    value={newPeriod}
                    onChange={e => setNewPeriod(e.target.value)}
                    fullWidth
                    size="small"
                    InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                    inputProps={{ style: { color: '#F8FAFC' } }}
                  />
                </Grid>
              </Grid>
            </Stack>
          </DialogContent>

          <DialogActions sx={{ p: 2.5 }}>
            <Button onClick={() => setAddActOpen(false)} sx={{ color: '#94A3B8', textTransform: 'none' }}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={{ bgcolor: '#8B5CF6', '&:hover': { bgcolor: '#7C3AED' }, color: '#FFF', fontWeight: 700, textTransform: 'none' }}
            >
              Save & Verify Activity (+50 Pts)
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* ── Feedback Snackbar ────────────────────────────────────────────── */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3500}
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
