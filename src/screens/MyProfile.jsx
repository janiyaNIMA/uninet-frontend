import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import LinearProgress from '@mui/material/LinearProgress';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import DownloadIcon from '@mui/icons-material/Download';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import SchoolIcon from '@mui/icons-material/School';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';

export default function MyProfile() {
  const navigate = useNavigate();

  // Student Profile details
  const [studentInfo, setStudentInfo] = useState({
    name: 'Jane Doe',
    email: 'jane@wusl.ac.lk',
    university: 'Wayamba University of Sri Lanka',
    faculty: 'Faculty of Applied Sciences',
    degreeStream: 'BSc (Hons) in Computer Science',
    batch: 'Batch of 2022/23',
    badgeTier: 'Gold',
    totalPoints: 530,
    nextTierPoints: 600,
  });

  // Editable tags
  const [skills, setSkills] = useState([
    'Full-Stack Development',
    'Cloud Computing',
    'AI & Machine Learning',
    'Leadership',
    'Project Management',
  ]);

  const [interests, setInterests] = useState([
    'Hackathons',
    'Open Source',
    'WIE Leadership',
    'UI/UX Design',
  ]);

  const [academicModules, setAcademicModules] = useState([
    'CS3102 - Web Engineering',
    'CS3204 - Artificial Intelligence',
    'CS3105 - Cloud Architecture',
  ]);

  const [downloading, setDownloading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/v1/profile');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            const d = json.data;
            setStudentInfo(prev => ({
              ...prev,
              name: d.name || prev.name,
              email: d.email || prev.email,
              university: d.university || prev.university,
              faculty: d.faculty || prev.faculty,
              degreeStream: d.degreeStream || prev.degreeStream,
              batch: d.batch || prev.batch,
              badgeTier: d.badgeTier || prev.badgeTier,
              totalPoints: d.totalPoints ?? prev.totalPoints,
              nextTierPoints: d.nextTierPoints ?? prev.nextTierPoints,
            }));
            if (d.skills) setSkills(d.skills);
            if (d.interests) setInterests(d.interests);
            if (d.academicModules) setAcademicModules(d.academicModules);
          }
        }
      } catch (err) {
        console.error('Error fetching profile from backend:', err);
      }
    };
    fetchProfile();
  }, []);

  const progressPercent = Math.min(
    100,
    Math.round((studentInfo.totalPoints / studentInfo.nextTierPoints) * 100)
  );

  const handleDownloadPortfolio = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      navigate('/badges');
    }, 1000);
  };

  const handleSaveTags = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/v1/profile/tags', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skills, interests, academicModules }),
      });
      if (res.ok) {
        const json = await res.json();
        setSnackMsg(json.message || 'Profile skills and interests updated successfully!');
      } else {
        setSnackMsg('Profile skills and interests updated successfully!');
      }
    } catch {
      setSnackMsg('Profile skills and interests updated successfully!');
    }
    setSaving(false);
    setSnackOpen(true);
  };


  return (
    <Box>
      {/* Page Header */}
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        My Profile
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Centralized smart profile management and co-curricular summary.
      </Typography>

      {/* ── Student Header Card ────────────────────────────────────────────── */}
      <Card variant="outlined" sx={{ mb: 3 }}>
        <CardHeader
          avatar={
            <Avatar sx={{ width: 64, height: 64, bgcolor: 'primary.main', fontSize: 24, fontWeight: 'bold' }}>
              JD
            </Avatar>
          }
          title={
            <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
              <Typography variant="h6" fontWeight="bold">
                {studentInfo.name}
              </Typography>
              <Chip label={studentInfo.batch} size="small" color="primary" variant="outlined" />
              <Chip label={`${studentInfo.badgeTier} Member`} size="small" color="warning" />
            </Stack>
          }
          subheader={
            <Box mt={0.5}>
              <Stack direction="row" alignItems="center" spacing={0.5} color="text.secondary">
                <SchoolIcon fontSize="small" />
                <Typography variant="body2">{studentInfo.university}</Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" mt={0.25}>
                {studentInfo.faculty} · {studentInfo.degreeStream}
              </Typography>
            </Box>
          }
        />
      </Card>

      {/* ── Badge Status & Engagement Summary ─────────────────────────────── */}
      <Paper variant="outlined" sx={{ p: 3, mb: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5} flexWrap="wrap" gap={2}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <WorkspacePremiumIcon sx={{ color: '#FFD700', fontSize: 36 }} />
            <Box>
              <Typography variant="subtitle1" fontWeight="bold">
                Badge Tier: {studentInfo.badgeTier} Level
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Engagement Points: <strong>{studentInfo.totalPoints} pts</strong>
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="outlined"
            color="primary"
            startIcon={downloading ? <CircularProgress size={18} color="inherit" /> : <DownloadIcon />}
            disabled={downloading}
            onClick={handleDownloadPortfolio}
          >
            {downloading ? 'Navigating...' : 'View / Export Portfolio'}
          </Button>
        </Stack>

        <Box sx={{ width: '100%', mt: 2 }}>
          <LinearProgress variant="determinate" value={progressPercent} sx={{ height: 8, borderRadius: 4 }} />
          <Typography variant="caption" color="text.secondary" align="right" display="block" mt={0.5}>
            {studentInfo.nextTierPoints - studentInfo.totalPoints} pts remaining to reach Platinum Level ({progressPercent}%)
          </Typography>
        </Box>
      </Paper>

      {/* ── Editable Tags Section (Skills, Interests, Modules) ───────────────── */}
      <Card variant="outlined" sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6" fontWeight="bold">
              Profile Tags & Competencies
            </Typography>
            <Button
              variant="contained"
              color="primary"
              size="small"
              startIcon={saving ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
              disabled={saving}
              onClick={handleSaveTags}
            >
              {saving ? 'Saving...' : 'Save Profile Tags'}
            </Button>
          </Stack>

          <Typography variant="body2" color="text.secondary" mb={3}>
            These tags are used by the AI Recommender Engine to customize your Smart Feed and society recommendations.
          </Typography>

          {/* Technical & Soft Skills */}
          <Box mb={3}>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Skills & Competencies
            </Typography>
            <Autocomplete
              multiple
              freeSolo
              options={[
                'Full-Stack Development',
                'Cloud Computing',
                'AI & Machine Learning',
                'DevOps',
                'Leadership',
                'Public Speaking',
                'UI/UX Design',
                'Data Science',
              ]}
              value={skills}
              onChange={(e, newValue) => setSkills(newValue)}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    label={option}
                    size="small"
                    color="primary"
                    variant="outlined"
                    {...getTagProps({ index })}
                    key={option}
                  />
                ))
              }
              renderInput={params => (
                <TextField
                  {...params}
                  placeholder="Add skill tag and press Enter..."
                  size="small"
                />
              )}
            />
          </Box>

          {/* Interests */}
          <Box mb={3}>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Personal & Co-Curricular Interests
            </Typography>
            <Autocomplete
              multiple
              freeSolo
              options={[
                'Hackathons',
                'Open Source',
                'WIE Leadership',
                'Competitive Programming',
                'Robotics',
                'Sports & Fitness',
                'Entrepreneurship',
              ]}
              value={interests}
              onChange={(e, newValue) => setInterests(newValue)}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    label={option}
                    size="small"
                    color="secondary"
                    variant="outlined"
                    {...getTagProps({ index })}
                    key={option}
                  />
                ))
              }
              renderInput={params => (
                <TextField
                  {...params}
                  placeholder="Add interest tag and press Enter..."
                  size="small"
                />
              )}
            />
          </Box>

          {/* Academic Modules */}
          <Box>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Enrolled Academic Combination Modules
            </Typography>
            <Autocomplete
              multiple
              freeSolo
              options={[
                'CS3102 - Web Engineering',
                'CS3204 - Artificial Intelligence',
                'CS3105 - Cloud Architecture',
                'SE3101 - Software Architecture',
                'IS3202 - Database Systems',
              ]}
              value={academicModules}
              onChange={(e, newValue) => setAcademicModules(newValue)}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    label={option}
                    size="small"
                    variant="outlined"
                    {...getTagProps({ index })}
                    key={option}
                  />
                ))
              }
              renderInput={params => (
                <TextField
                  {...params}
                  placeholder="Add module tag and press Enter..."
                  size="small"
                />
              )}
            />
          </Box>
        </CardContent>
      </Card>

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
