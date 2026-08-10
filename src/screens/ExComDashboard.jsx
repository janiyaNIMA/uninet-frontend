import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import IconButton from '@mui/material/IconButton';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Slider from '@mui/material/Slider';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

// Auth helper
const authHeader = () => ({
  'Authorization': `Bearer ${localStorage.getItem('uninet_token') || ''}`,
  'Content-Type': 'application/json',
});

const STEPS = ['Basic Event Info', 'Target Audience & Skills', 'Flyer & Publish'];

export default function ExComDashboard() {
  // Stepper state for Event Post Creator
  const [activeStep, setActiveStep] = useState(0);
  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    targetModules: ['CS3102 - Web Engineering'],
    requiredSkills: ['React', 'Leadership'],
    flyerName: '',
  });

  // Recruitment drives state
  const [drives, setDrives] = useState([]);
  const [excomStats, setExcomStats] = useState(null);

  // Boost promotion dialog state
  const [boostDialogOpen, setBoostDialogOpen] = useState(false);
  const [selectedDrive, setSelectedDrive] = useState(null);
  const [targetReach, setTargetReach] = useState(500);

  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');

  useEffect(() => {
    const fetchExComStats = async () => {
      try {
        const res = await fetch('/api/v1/excom/dashboard', { headers: authHeader() });
        if (res.ok) {
          const json = await res.json();
          if (json.data) setExcomStats(json.data);
        }
      } catch (err) {
        console.error('Error fetching ExCom dashboard:', err);
      }
    };
    const fetchDrives = async () => {
      try {
        const res = await fetch('/api/v1/recruitment/drives', { headers: authHeader() });
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) setDrives(json.data);
        }
      } catch (err) {
        console.error('Error fetching recruitment drives:', err);
      }
    };
    fetchExComStats();
    fetchDrives();
  }, []);

  const showFeedback = (msg) => {
    setSnackMsg(msg);
    setSnackOpen(true);
  };

  const handleNextStep = async () => {
    if (activeStep === STEPS.length - 1) {
      try {
        await fetch('/api/v1/excom/events', {
          method: 'POST',
          headers: authHeader(),
          body: JSON.stringify(eventData),
        });
      } catch (err) {
        console.error('Error posting event to backend:', err);
      }

      showFeedback(`Event post "${eventData.title || 'New Event'}" published successfully to student feeds!`);
      setActiveStep(0);
      setEventData({
        title: '',
        description: '',
        targetModules: [],
        requiredSkills: [],
        flyerName: '',
      });
    } else {
      setActiveStep(prev => prev + 1);
    }
  };


  const handleBackStep = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleOpenBoostDialog = (drive) => {
    setSelectedDrive(drive);
    setBoostDialogOpen(true);
  };

  const handleConfirmBoost = () => {
    setBoostDialogOpen(false);
    showFeedback(`Boost promotion activated for "${selectedDrive?.title}" targeting ${targetReach} students!`);
  };

  const handleDeleteDrive = async (id) => {
    try {
      await fetch(`/api/v1/recruitment/drives/${id}`, {
        method: 'DELETE',
        headers: authHeader(),
      });
    } catch (err) {
      console.error('Error deleting drive:', err);
    }
    setDrives(prev => prev.filter(d => d.id !== id));
    showFeedback('Recruitment drive removed.');
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Society Committee / ExCom Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Operational command center for event posts, recruitment drives, and targeted promotion boosts.
      </Typography>

      {/* ── 1. Event Post Creator (Multi-step Stepper) ────────────────────── */}
      <Card variant="outlined" sx={{ mb: 4 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Event Post Creator
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Create a new workshop, hackathon, or seminar post to push directly to recommended student feeds.
          </Typography>

          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {STEPS.map(label => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Step 1: Basic Info */}
          {activeStep === 0 && (
            <Stack spacing={2} sx={{ maxWidth: 600 }}>
              <TextField
                label="Event Title"
                placeholder="e.g. IEEE Full-Stack Web Development Sprint"
                value={eventData.title}
                onChange={e => setEventData({ ...eventData, title: e.target.value })}
                fullWidth
                size="small"
              />
              <TextField
                label="Event Description"
                placeholder="Brief summary of event schedule, prerequisites, and takeaways..."
                multiline
                rows={3}
                value={eventData.description}
                onChange={e => setEventData({ ...eventData, description: e.target.value })}
                fullWidth
                size="small"
              />
            </Stack>
          )}

          {/* Step 2: Target Audience & Skills */}
          {activeStep === 1 && (
            <Stack spacing={2} sx={{ maxWidth: 600 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Target Module Tags
              </Typography>
              <Autocomplete
                multiple
                freeSolo
                options={['CS3102 - Web Engineering', 'CS3204 - AI', 'CS3105 - Cloud', 'All Faculties']}
                value={eventData.targetModules}
                onChange={(e, val) => setEventData({ ...eventData, targetModules: val })}
                renderTags={(val, getTagProps) =>
                  val.map((opt, index) => (
                    <Chip label={opt} size="small" color="primary" {...getTagProps({ index })} key={opt} />
                  ))
                }
                renderInput={params => <TextField {...params} placeholder="Select target modules..." size="small" />}
              />

              <Typography variant="subtitle2" fontWeight="bold" sx={{ mt: 1 }}>
                Required & Gained Skills
              </Typography>
              <Autocomplete
                multiple
                freeSolo
                options={['React', 'Node.js', 'Python', 'Leadership', 'Cloud Computing', 'UI/UX']}
                value={eventData.requiredSkills}
                onChange={(e, val) => setEventData({ ...eventData, requiredSkills: val })}
                renderTags={(val, getTagProps) =>
                  val.map((opt, index) => (
                    <Chip label={opt} size="small" color="secondary" {...getTagProps({ index })} key={opt} />
                  ))
                }
                renderInput={params => <TextField {...params} placeholder="Select skills..." size="small" />}
              />
            </Stack>
          )}

          {/* Step 3: Flyer Upload & Summary */}
          {activeStep === 2 && (
            <Stack spacing={2} sx={{ maxWidth: 600 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Upload Event Flyer
              </Typography>
              <Button
                variant="outlined"
                component="label"
                startIcon={<CloudUploadIcon />}
                sx={{ py: 2, borderStyle: 'dashed' }}
              >
                {eventData.flyerName ? `Selected: ${eventData.flyerName}` : 'Click to Upload Flyer Image (PNG/JPG)'}
                <input
                  hidden
                  type="file"
                  accept="image/*"
                  onChange={e => setEventData({ ...eventData, flyerName: e.target.files[0]?.name || '' })}
                />
              </Button>

              <Paper variant="outlined" sx={{ p: 2, bgcolor: 'action.hover', mt: 1 }}>
                <Typography variant="subtitle2" fontWeight="bold">Post Summary Preview:</Typography>
                <Typography variant="body2">Title: {eventData.title || '(Untitled Event)'}</Typography>
                <Typography variant="body2">Target Modules: {eventData.targetModules.join(', ') || 'None'}</Typography>
                <Typography variant="body2">Skills: {eventData.requiredSkills.join(', ') || 'None'}</Typography>
              </Paper>
            </Stack>
          )}

          {/* Stepper Navigation Buttons */}
          <Box display="flex" justifyContent="flex-end" gap={1} mt={4}>
            <Button disabled={activeStep === 0} onClick={handleBackStep}>
              Back
            </Button>
            <Button variant="contained" onClick={handleNextStep}>
              {activeStep === STEPS.length - 1 ? 'Publish Event Post' : 'Next Step'}
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* ── 2. Active Recruitment Drive Managers ─────────────────────────── */}
      <Card variant="outlined" sx={{ mb: 4 }}>
        <CardContent sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6" fontWeight="bold">
              Active Committee Recruitment Drive Managers
            </Typography>
            <Button size="small" variant="outlined" color="primary">
              + New Recruitment Drive
            </Button>
          </Stack>

          <TableContainer component={Paper} variant="outlined">
            <Table sx={{ minWidth: 650 }}>
              <TableHead sx={{ bgcolor: 'action.hover' }}>
                <TableRow>
                  <TableCell fontWeight="bold">Drive Title</TableCell>
                  <TableCell fontWeight="bold">Type</TableCell>
                  <TableCell fontWeight="bold">Target Audience</TableCell>
                  <TableCell fontWeight="bold">Applicants</TableCell>
                  <TableCell fontWeight="bold">Deadline</TableCell>
                  <TableCell fontWeight="bold">Status</TableCell>
                  <TableCell fontWeight="bold" align="center">Actions & Boost</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {drives.map(drive => (
                  <TableRow key={drive.id} hover>
                    <TableCell fontWeight="medium">{drive.title}</TableCell>
                    <TableCell>
                      <Chip label={drive.roleType} size="small" variant="outlined" />
                    </TableCell>
                    <TableCell>{drive.targetAudience}</TableCell>
                    <TableCell fontWeight="bold" color="primary.main">
                      {drive.applicants} candidates
                    </TableCell>
                    <TableCell>{drive.deadline}</TableCell>
                    <TableCell>
                      <Chip
                        label={drive.status}
                        color={drive.status === 'Active' ? 'success' : 'default'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Button
                          size="small"
                          variant="contained"
                          color="warning"
                          startIcon={<RocketLaunchIcon />}
                          onClick={() => handleOpenBoostDialog(drive)}
                        >
                          Boost
                        </Button>
                        <IconButton size="small" color="primary">
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDeleteDrive(drive.id)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* ── 3. Boost Promotions Dialog ────────────────────────────────────── */}
      <Dialog open={boostDialogOpen} onClose={() => setBoostDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <RocketLaunchIcon color="warning" />
          Boost Promotion Controls
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Boosting prioritizes this event post to the top of targeted student feeds based on profile match score.
          </Typography>

          <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
            Target Reach Selector: {targetReach} Students
          </Typography>
          <Slider
            value={targetReach}
            onChange={(e, val) => setTargetReach(val)}
            min={100}
            max={2000}
            step={100}
            valueLabelDisplay="auto"
            color="warning"
          />
          <Typography variant="caption" color="text.secondary">
            Estimated reach: {targetReach} active students in Faculty of Applied Sciences & Engineering.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBoostDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" color="warning" onClick={handleConfirmBoost}>
            Activate Boost
          </Button>
        </DialogActions>
      </Dialog>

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
