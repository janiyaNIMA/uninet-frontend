import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchApi, authHeader } from '../utils/api';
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

      const response = await fetchApi(`/feed?${params.toString()}`, {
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
      const response = await fetchApi(`/feed/events/${id}/register`, {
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
    <Box sx={{ pb: 4 }}>
      <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: -0.5 }} gutterBottom>
        Smart Feed
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3.5}>
        AI-powered recommendations based on your profile
      </Typography>

      {/* Search & Filters with spacious padding */}
      <Stack direction="row" spacing={2.5} mb={4} flexWrap="wrap" useFlexGap sx={{ rowGap: 2.5 }}>
        <TextField
          id="smart-feed-search"
          placeholder="Search events or societies…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          size="small"
          sx={{ flex: { xs: '1 1 100%', sm: '1 1 260px' } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>
            ),
          }}
        />
        <FormControl size="small" sx={{ flex: { xs: '1 1 calc(50% - 10px)', sm: '0 0 170px' }, minWidth: 130 }}>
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
        <FormControl size="small" sx={{ flex: { xs: '1 1 calc(50% - 10px)', sm: '0 0 190px' }, minWidth: 150 }}>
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
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      ) : (
        /* Event Cards Grid */
        <Grid container spacing={3.5}>
          {events.length === 0 && (
            <Grid item xs={12}>
              <Typography color="text.secondary">No events match your filters.</Typography>
            </Grid>
          )}
          {events.map(ev => (
            <Grid item xs={12} sm={6} md={4} lg={4} key={ev.id}>
              <Card
                variant="outlined"
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 3,
                  transition: 'all 0.25s ease-in-out',
                  '&:hover': {
                    boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <CardMedia
                  component="img"
                  height="170"
                  image={ev.image}
                  alt={ev.title}
                />
                <CardContent sx={{ flex: 1, p: 2.5, pb: 1.5 }}>
                  <Typography variant="subtitle1" fontWeight={700} gutterBottom sx={{ lineHeight: 1.3 }}>
                    {ev.title}
                  </Typography>
                  <Chip
                    label={`${ev.matchScore}% match`}
                    color={matchColor(ev.matchScore)}
                    size="small"
                    sx={{ mb: 1.5, fontWeight: 700, px: 0.5 }}
                  />
                  <Typography variant="body2" color="text.secondary" fontWeight={600}>{ev.society}</Typography>
                  <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>📅 {ev.date}</Typography>
                  
                  <Stack direction="row" flexWrap="wrap" gap={0.8} mt={1.5}>
                    {ev.tags.map(tag => (
                      <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ py: 0.2 }} />
                    ))}
                  </Stack>
                </CardContent>
                <CardActions sx={{ justifyContent: 'space-between', px: 2.5, pb: 2.5, pt: 1 }}>
                  <Button
                    id={`view-event-${ev.id}`}
                    size="small"
                    onClick={() => navigate(`/events/${ev.id}`)}
                    sx={{ textTransform: 'none', fontWeight: 600 }}
                  >
                    View Details
                  </Button>
                  <Button
                    id={`register-event-${ev.id}`}
                    size="small"
                    variant="contained"
                    disabled={registered[ev.id] || ev.isRegistered}
                    onClick={() => handleRegister(ev.id)}
                    sx={{ px: 2, py: 0.8, fontWeight: 700, textTransform: 'none', borderRadius: 2 }}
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
