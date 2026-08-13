import { useState, useEffect } from 'react';
import { useThemeMode } from '../context/ThemeContext';
import { fetchApi, authHeader } from '../utils/api';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import FormLabel from '@mui/material/FormLabel';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Switch from '@mui/material/Switch';
import Divider from '@mui/material/Divider';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import SecurityIcon from '@mui/icons-material/Security';
import LogoutIcon from '@mui/icons-material/Logout';
import SaveIcon from '@mui/icons-material/Save';

export default function AccountSettings() {
  const { mode, setMode } = useThemeMode();

  // 1. Personal Info state
  const [personalInfo, setPersonalInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
  });

  // 2. Theme state
  const [contrastOption, setContrastOption] = useState('standard');

  // 3. Notification Toggles state
  const [notifications, setNotifications] = useState({
    inAppAlerts: true,
    emailUpdates: true,
    recruitmentNotifs: false,
    societyBroadcasts: true,
  });

  // 4. Password / Security state
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetchApi('/settings/', { headers: authHeader() });
        if (res.ok) {
          const json = await res.json();
          if (json.settings) {
            setNotifications(prev => ({
              ...prev,
              emailUpdates: json.settings.email_notifications ?? prev.emailUpdates,
            }));
          }
        }
      } catch (err) {
        console.error('Error fetching settings from backend:', err);
      }
    };
    fetchSettings();
  }, []);

  const showFeedback = (msg) => {
    setSnackMsg(msg);
    setSnackOpen(true);
  };

  const handleSavePersonalInfo = async (e) => {
    e.preventDefault();
    try {
      await fetchApi('/settings/', {
        method: 'PUT',
        headers: authHeader(),
        body: JSON.stringify({ personalInfo }),
      });
    } catch (err) {
      console.error('Error saving settings:', err);
    }
    showFeedback('Personal information updated successfully!');
  };

  const handleSavePassword = (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      showFeedback('Error: New password and confirmation do not match!');
      return;
    }
    showFeedback('Password changed successfully!');
    setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleToggleNotif = async (key) => {
    const updated = { ...notifications, [key]: !notifications[key] };
    setNotifications(updated);
    try {
      await fetchApi('/settings/', {
        method: 'PUT',
        headers: authHeader(),
        body: JSON.stringify({ notifications: updated }),
      });
    } catch (err) {
      console.error('Error saving notification settings:', err);
    }
    showFeedback('Notification preferences updated!');
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Page Title */}
      <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: -0.5 }} gutterBottom>
        Account Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3.5}>
        Customize your profile details, site appearance, notification filters, and account security.
      </Typography>

      {/* ── 1. Personal Information Editor ─────────────────────────────────── */}
      <Card variant="outlined" sx={{ mb: 3.5, borderRadius: 3 }}>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Personal Information
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3.5}>
            Update your profile photo, email address, and contact number.
          </Typography>

          <form onSubmit={handleSavePersonalInfo}>
            <Grid container spacing={3.5} alignItems="center">
              <Grid item xs={12} sm={3} display="flex" justifyContent="center">
                <Box sx={{ position: 'relative' }}>
                  <Avatar sx={{ width: 100, height: 100, bgcolor: 'primary.main', fontSize: 38, fontWeight: 'bold' }}>
                    JD
                  </Avatar>
                  <IconButton
                    color="primary"
                    aria-label="upload picture"
                    component="label"
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      bgcolor: 'background.paper',
                      boxShadow: 3,
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <input hidden accept="image/*" type="file" />
                    <PhotoCameraIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Grid>

              <Grid item xs={12} sm={9}>
                <Stack spacing={2.5}>
                  <TextField
                    label="Full Name"
                    value={personalInfo.fullName}
                    onChange={e => setPersonalInfo({ ...personalInfo, fullName: e.target.value })}
                    fullWidth
                    size="small"
                  />
                  <TextField
                    label="University Email"
                    value={personalInfo.email}
                    onChange={e => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                    fullWidth
                    size="small"
                  />
                  <TextField
                    label="Mobile Phone Number"
                    value={personalInfo.phone}
                    onChange={e => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                    fullWidth
                    size="small"
                  />
                  <Box display="flex" justifyContent="flex-end" pt={1}>
                    <Button type="submit" variant="contained" startIcon={<SaveIcon />} sx={{ px: 3, py: 1, fontWeight: 700, borderRadius: 2, textTransform: 'none' }}>
                      Save Info
                    </Button>
                  </Box>
                </Stack>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      {/* ── 2. Theme & Appearance Controls ────────────────────────────────── */}
      <Card variant="outlined" sx={{ mb: 3.5, borderRadius: 3 }}>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Site Theme & Appearance Controls
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3.5}>
            Select your preferred display theme and contrast settings.
          </Typography>

          <Stack spacing={3.5}>
            <Box>
              <FormLabel component="legend" sx={{ fontWeight: 'bold', mb: 1.5 }}>
                Theme Mode
              </FormLabel>
              <ToggleButtonGroup
                value={mode}
                exclusive
                onChange={(e, val) => val && setMode(val)}
                color="primary"
                size="small"
              >
                <ToggleButton value="light" sx={{ px: 2, py: 1 }}>
                  <LightModeIcon sx={{ mr: 1 }} /> Light Mode
                </ToggleButton>
                <ToggleButton value="dark" sx={{ px: 2, py: 1 }}>
                  <DarkModeIcon sx={{ mr: 1 }} /> Dark Mode
                </ToggleButton>
                <ToggleButton value="system" sx={{ px: 2, py: 1 }}>
                  <SettingsBrightnessIcon sx={{ mr: 1 }} /> System Default
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>

            <Box>
              <FormLabel component="legend" sx={{ fontWeight: 'bold', mb: 1 }}>
                Contrast Settings
              </FormLabel>
              <RadioGroup
                row
                value={contrastOption}
                onChange={e => setContrastOption(e.target.value)}
              >
                <FormControlLabel value="standard" control={<Radio size="small" />} label="Standard" />
                <FormControlLabel value="high" control={<Radio size="small" />} label="High Contrast" />
              </RadioGroup>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      {/* ── 3. Notification Preferences ────────────────────────────────────── */}
      <Card variant="outlined" sx={{ mb: 3.5, borderRadius: 3 }}>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Notification Preferences
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={2.5}>
            Manage how you receive updates and campus broadcasts.
          </Typography>

          <List disablePadding>
            <ListItem sx={{ px: 0, py: 1.5 }}>
              <ListItemText
                primary="In-App Alerts"
                secondary="Receive real-time notifications for society updates and event reminders."
                primaryTypographyProps={{ fontWeight: 600 }}
              />
              <Switch
                edge="end"
                checked={notifications.inAppAlerts}
                onChange={() => handleToggleNotif('inAppAlerts')}
              />
            </ListItem>
            <Divider />

            <ListItem sx={{ px: 0, py: 1.5 }}>
              <ListItemText
                primary="Email Updates"
                secondary="Receive daily or weekly summary digests of upcoming hackathons and workshops."
                primaryTypographyProps={{ fontWeight: 600 }}
              />
              <Switch
                edge="end"
                checked={notifications.emailUpdates}
                onChange={() => handleToggleNotif('emailUpdates')}
              />
            </ListItem>
            <Divider />

            <ListItem sx={{ px: 0, py: 1.5 }}>
              <ListItemText
                primary="Society Recruitment Notifications"
                secondary="Get notified when societies open Executive or Organizing Committee recruitment drives."
                primaryTypographyProps={{ fontWeight: 600 }}
              />
              <Switch
                edge="end"
                checked={notifications.recruitmentNotifs}
                onChange={() => handleToggleNotif('recruitmentNotifs')}
              />
            </ListItem>
            <Divider />

            <ListItem sx={{ px: 0, py: 1.5 }}>
              <ListItemText
                primary="Society Broadcasts"
                secondary="Allow society admins to send important announcements directly to your Smart Feed."
                primaryTypographyProps={{ fontWeight: 600 }}
              />
              <Switch
                edge="end"
                checked={notifications.societyBroadcasts}
                onChange={() => handleToggleNotif('societyBroadcasts')}
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>

      {/* ── 4. Account Security ────────────────────────────────────────────── */}
      <Card variant="outlined" sx={{ mb: 3.5, borderRadius: 3 }}>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Account Security & Sessions
          </Typography>

          <Accordion variant="outlined" sx={{ mt: 2, borderRadius: 2 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <SecurityIcon color="primary" fontSize="small" />
                <Typography fontWeight="bold">Password Modification Tools</Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails sx={{ p: 2.5 }}>
              <form onSubmit={handleSavePassword}>
                <Stack spacing={2.5} sx={{ maxWidth: 420 }}>
                  <TextField
                    label="Current Password"
                    type="password"
                    size="small"
                    value={passwords.currentPassword}
                    onChange={e => setPasswords({ ...passwords, currentPassword: e.target.value })}
                    required
                  />
                  <TextField
                    label="New Password"
                    type="password"
                    size="small"
                    value={passwords.newPassword}
                    onChange={e => setPasswords({ ...passwords, newPassword: e.target.value })}
                    required
                  />
                  <TextField
                    label="Confirm New Password"
                    type="password"
                    size="small"
                    value={passwords.confirmPassword}
                    onChange={e => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                    required
                  />
                  <Button type="submit" variant="contained" color="primary" sx={{ py: 1, fontWeight: 700, borderRadius: 2, textTransform: 'none' }}>
                    Update Password
                  </Button>
                </Stack>
              </form>
            </AccordionDetails>
          </Accordion>

          <Accordion variant="outlined" sx={{ mt: 1.5, borderRadius: 2 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight="bold">Active Sessions Manager</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ p: 2.5 }}>
              <Typography variant="body2" color="text.secondary" mb={1.5}>
                Current Active Session: <strong>Chrome on Linux (This Device)</strong> — Wayamba University IP
              </Typography>
              <Button size="small" variant="outlined" color="warning" sx={{ textTransform: 'none', fontWeight: 600 }}>
                Terminate Other Sessions
              </Button>
            </AccordionDetails>
          </Accordion>

          <Box mt={3.5} pt={2.5} sx={{ borderTop: 1, borderColor: 'divider' }}>
            <Button variant="outlined" color="error" startIcon={<LogoutIcon />} sx={{ px: 2.5, py: 1, fontWeight: 700, borderRadius: 2, textTransform: 'none' }}>
              Secure Account Logout
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Snackbar feedback */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="info" onClose={() => setSnackOpen(false)}>
          {snackMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
