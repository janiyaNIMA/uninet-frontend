import { useState } from 'react';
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
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';

// Mock data
const EVENTS = [
  {
    id: 1,
    title: 'IEEE Cloud Computing Workshop',
    society: 'IEEE CS Chapter',
    category: 'workshop',
    module: 'Computer Science',
    date: '2026-08-20',
    matchScore: 95,
    image: 'https://picsum.photos/seed/cloud/400/200',
    tags: ['Cloud', 'AWS', 'DevOps'],
  },
  {
    id: 2,
    title: 'HackElite 2026 – Hackathon',
    society: 'IEEE SBC WUSL',
    category: 'hackathon',
    module: 'Engineering',
    date: '2026-09-05',
    matchScore: 88,
    image: 'https://picsum.photos/seed/hackathon/400/200',
    tags: ['AI', 'Innovation', 'Team'],
  },
  {
    id: 3,
    title: 'WIE Leadership Summit',
    society: 'IEEE WIE AG',
    category: 'seminar',
    module: 'All Faculties',
    date: '2026-08-28',
    matchScore: 82,
    image: 'https://picsum.photos/seed/wie/400/200',
    tags: ['Leadership', 'WIE', 'Mentorship'],
  },
  {
    id: 4,
    title: 'Inter-Faculty Sports Meet',
    society: 'Sports Council',
    category: 'sports',
    module: 'All Faculties',
    date: '2026-09-10',
    matchScore: 65,
    image: 'https://picsum.photos/seed/sports/400/200',
    tags: ['Sports', 'Health', 'Team'],
  },
  {
    id: 5,
    title: 'Full-Stack Dev Bootcamp',
    society: 'FOSS Club',
    category: 'workshop',
    module: 'IT',
    date: '2026-08-25',
    matchScore: 91,
    image: 'https://picsum.photos/seed/foss/400/200',
    tags: ['React', 'Node.js', 'Open Source'],
  },
  {
    id: 6,
    title: 'Entrepreneurship Pitch Night',
    society: 'E-Club',
    category: 'seminar',
    module: 'Business',
    date: '2026-09-01',
    matchScore: 74,
    image: 'https://picsum.photos/seed/eclub/400/200',
    tags: ['Startup', 'Pitch', 'Business'],
  },
];

const CATEGORIES = ['All', 'workshop', 'hackathon', 'seminar', 'sports'];
const MODULES = ['All Modules', 'Computer Science', 'Engineering', 'IT', 'Business', 'All Faculties'];

function matchColor(score) {
  if (score >= 90) return 'success';
  if (score >= 75) return 'primary';
  return 'default';
}

export default function SmartFeed() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [module, setModule] = useState('All Modules');
  const [snackOpen, setSnackOpen] = useState(false);
  const [registered, setRegistered] = useState({});

  const filtered = EVENTS.filter(ev => {
    const matchSearch = ev.title.toLowerCase().includes(search.toLowerCase()) ||
      ev.society.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || ev.category === category;
    const matchMod = module === 'All Modules' || ev.module === module || ev.module === 'All Faculties';
    return matchSearch && matchCat && matchMod;
  });

  const handleRegister = (id) => {
    setRegistered(prev => ({ ...prev, [id]: true }));
    setSnackOpen(true);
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
      <Stack direction="row" spacing={2} mb={3} flexWrap="wrap">
        <TextField
          id="smart-feed-search"
          placeholder="Search events or societies…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          size="small"
          sx={{ flex: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>
            ),
          }}
        />
        <FormControl size="small" sx={{ minWidth: 160 }}>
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
        <FormControl size="small" sx={{ minWidth: 180 }}>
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

      {/* Event Cards */}
      <Grid container spacing={3}>
        {filtered.length === 0 && (
          <Grid item xs={12}>
            <Typography color="text.secondary">No events match your filters.</Typography>
          </Grid>
        )}
        {filtered.map(ev => (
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
                  disabled={registered[ev.id]}
                  onClick={() => handleRegister(ev.id)}
                >
                  {registered[ev.id] ? 'Registered ✓' : 'Register'}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Feedback Snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSnackOpen(false)}>
          Successfully registered! Check your email for confirmation.
        </Alert>
      </Snackbar>
    </Box>
  );
}
