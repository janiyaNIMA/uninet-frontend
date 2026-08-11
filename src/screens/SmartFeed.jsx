import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Stack from '@mui/material/Stack';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';

const CATEGORIES = ['All', 'workshop', 'hackathon', 'seminar', 'sports'];
const MODULES = ['All Modules', 'Computer Science', 'Engineering', 'IT', 'Business', 'All Faculties'];

// Auth helper
const authHeader = () => ({
  'Authorization': `Bearer ${localStorage.getItem('uninet_token') || ''}`,
  'Content-Type': 'application/json',
});

function matchColor(score) {
  if (score >= 90) return 'success';
  if (score >= 75) return 'primary';
  return 'default';
}

export default function SmartFeed() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [module, setModule] = useState('All Modules');
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMessage, setSnackMessage] = useState('');
  const [registered, setRegistered] = useState({});

  const fetchFeed = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category !== 'All') params.append('category', category);
      if (module !== 'All Modules') params.append('module', module);

      const response = await fetch(`/api/v1/feed?${params.toString()}`, {
        headers: authHeader(),
      });
      const json = await response.json();

      if (json.success) {
        setEvents(json.data);
      } else {
        setEvents([]);
      }
    } catch (err) {
      console.error('Error fetching feed from backend:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
  }, [search, category, module]);

  const handleRegister = async (id) => {
    try {
      const response = await fetch(`/api/v1/feed/events/${id}/register`, {
        method: 'POST',
        headers: authHeader(),
      });
      const json = await response.json();

      if (json.success) {
        setRegistered(prev => ({ ...prev, [id]: true }));
        setSnackMessage(json.message || 'Successfully registered!');
        setSnackOpen(true);
      }
    } catch (err) {
      console.error('Registration failed:', err);
    }
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Smart Feed
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        AI-powered recommendations based on your profile
      </Typography>

      {/* Search & Filters */}
      <Stack direction="row" spacing={2} mb={3} flexWrap="wrap" useFlexGap sx={{ rowGap: 2 }}>
        <TextField
          id="smart-feed-search"
          placeholder="Search events or societies…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          size="small"
          sx={{ flex: { xs: '1 1 100%', sm: '1 1 240px' } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>
            ),
          }}
        />
        <FormControl size="small" sx={{ flex: { xs: '1 1 calc(50% - 8px)', sm: '0 0 160px' }, minWidth: 120 }}>
          <InputLabel id="category-label">Category</InputLabel>
          <Select
            labelId="category-label"
            id="category-select"
            value={category}
            label="Category"
            onChange={e => setCategory(e.target.value)}
          >
            {CATEGORIES.map(c => <MenuItem key={c} value={c}>{c === 'All' ? 'All Categories' : c.charAt(0).toUpperCase() + c.slice(1)}</MenuItem>)}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ flex: { xs: '1 1 calc(50% - 8px)', sm: '0 0 180px' }, minWidth: 140 }}>
          <InputLabel id="module-label">Module</InputLabel>
          <Select
            labelId="module-label"
            id="module-select"
            value={module}
            label="Module"
            onChange={e => setModule(e.target.value)}
          >
            {MODULES.map(m => <MenuItem key={m} value={m}>{m}</MenuItem>)}
          </Select>
        </FormControl>
      </Stack>

      {/* Loading indicator */}
      {loading ? (
        <Box display="flex" justifyContent="center" py={5}>
          <CircularProgress />
        </Box>
      ) : (
        /* Event Cards */
        <Grid container spacing={3}>
          {events.length === 0 && (
            <Grid item xs={12}>
              <Typography color="text.secondary">No events match your filters.</Typography>
            </Grid>
          )}
          {events.map(ev => (
            <Grid item xs={12} sm={6} md={4} lg={4} key={ev.id}>
              <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="160"
                  image={ev.image}
                  alt={ev.title}
                />
                <CardContent sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {ev.title}
                  </Typography>
                  <Chip
                    label={`${ev.matchScore}% match`}
                    color={matchColor(ev.matchScore)}
                    size="small"
                    sx={{ mb: 1 }}
                  />
                  <Typography variant="body2" color="text.secondary">{ev.society}</Typography>
                  <Typography variant="caption" color="text.secondary">📅 {ev.date}</Typography>
                  <Stack direction="row" flexWrap="wrap" gap={0.5} mt={1}>
                    {ev.tags.map(tag => (
                      <Chip key={tag} label={tag} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </CardContent>
                <CardActions>
                  <Button
                    id={`view-event-${ev.id}`}
                    size="small"
                    onClick={() => navigate(`/events/${ev.id}`)}
                  >
                    View Details
                  </Button>
                  <Button
                    id={`register-event-${ev.id}`}
                    size="small"
                    variant="contained"
                    disabled={registered[ev.id] || ev.isRegistered}
                    onClick={() => handleRegister(ev.id)}
                  >
                    {(registered[ev.id] || ev.isRegistered) ? 'Registered ✓' : 'Register'}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Feedback Snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSnackOpen(false)}>
          {snackMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
