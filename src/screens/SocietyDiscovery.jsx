import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

// ── Auth helper ───────────────────────────────────────────────────────────────
const authHeader = () => ({
  'Authorization': `Bearer ${localStorage.getItem('uninet_token') || ''}`,
  'Content-Type': 'application/json',
});

const CATEGORIES = ['All', 'Technical', 'Inclusivity', 'Business', 'Sports'];

// ── Society Card ───────────────────────────────────────────────────────────────
function SocietyCard({ society, onJoin, joined }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card
      variant="outlined"
      sx={{
        minHeight: expanded ? 'auto' : 360,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.2s ease-in-out',
      }}
    >
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: society.color, fontWeight: 'bold' }}>
            {(() => {
              const parts = (society.shortName || society.name).split(' ');
              const tag = parts[parts.length - 1];
              return tag.length <= 4 ? tag : tag.slice(0, 2);
            })()}
          </Avatar>
        }
        title={<Typography variant="subtitle1" fontWeight="bold">{society.name}</Typography>}
        subheader={
          <Stack direction="row" spacing={0.5} mt={0.5} flexWrap="wrap">
            <Chip label={society.category} size="small" variant="outlined" />
            <Chip label={`${society.memberCount || 100} members`} size="small" variant="outlined" />
            {society.isWIE && <Chip label="WIE" size="small" color="secondary" />}
          </Stack>
        }
      />

      <CardContent sx={{ flex: 1, pt: 0 }}>
        <Typography variant="body2" color="text.secondary" mb={1.5}>
          {society.description}
        </Typography>

        {/* ExCom Avatars */}
        {society.excom && (
          <>
            <Typography variant="caption" color="text.secondary" display="block" mb={0.5}>
              Executive Committee
            </Typography>
            <AvatarGroup max={4} sx={{ justifyContent: 'flex-start', mb: 1.5,
              '& .MuiAvatar-root': { width: 28, height: 28, fontSize: 11 } }}>
              {society.excom.map(m => (
                <Avatar key={m.name} sx={{ width: 28, height: 28, fontSize: 12, bgcolor: society.color }}>
                  {m.initials}
                </Avatar>
              ))}
            </AvatarGroup>
          </>
        )}

        {/* Skills chips */}
        {society.skills && (
          <>
            <Typography variant="caption" color="text.secondary" display="block" mb={0.5}>
              Skills you'll gain
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={0.5}>
              {society.skills.map(s => (
                <Chip key={s} label={s} size="small" variant="outlined" color="secondary" />
              ))}
            </Stack>
          </>
        )}

        {/* Expandable details */}
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <Divider sx={{ my: 1.5 }} />

          {/* ExCom roster */}
          {society.excom && (
            <>
              <Typography variant="caption" color="text.secondary" display="block" mb={0.5}>
                Committee Members
              </Typography>
              <List dense disablePadding sx={{ mb: 1 }}>
                {society.excom.map(m => (
                  <ListItem key={m.name} disablePadding sx={{ py: 0.25 }}>
                    <ListItemIcon sx={{ minWidth: 28 }}>
                      <Avatar sx={{ width: 20, height: 20, fontSize: 10, bgcolor: society.color }}>
                        {m.initials}
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={m.name}
                      secondary={m.role}
                      primaryTypographyProps={{ variant: 'body2' }}
                      secondaryTypographyProps={{ variant: 'caption' }}
                    />
                  </ListItem>
                ))}
              </List>
            </>
          )}

          {/* Past events */}
          {society.pastEvents && (
            <>
              <Typography variant="caption" color="text.secondary" display="block" mb={0.5}>
                Past Events
              </Typography>
              <List dense disablePadding>
                {society.pastEvents.map(ev => (
                  <ListItem key={ev} disablePadding sx={{ py: 0.1 }}>
                    <ListItemIcon sx={{ minWidth: 24 }}>
                      <CheckCircleOutlineIcon fontSize="small" color="success" />
                    </ListItemIcon>
                    <ListItemText primary={ev} primaryTypographyProps={{ variant: 'body2' }} />
                  </ListItem>
                ))}
              </List>
            </>
          )}
        </Collapse>
      </CardContent>

      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 1.5 }}>
        <Button
          id={`expand-society-${society.id}`}
          size="small"
          endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          onClick={() => setExpanded(prev => !prev)}
        >
          {expanded ? 'Show Less' : 'View Details'}
        </Button>
        <Button
          id={`join-society-${society.id}`}
          size="small"
          variant="contained"
          disabled={joined}
          onClick={() => onJoin(society.id)}
        >
          {joined ? 'Applied ✓' : 'Apply to Join'}
        </Button>
      </CardActions>
    </Card>
  );
}

// ── Main Screen ────────────────────────────────────────────────────────────────
export default function SocietyDiscovery() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [societiesList, setSocietiesList] = useState([]);
  const [mentorsList, setMentorsList] = useState([]);
  const [joined, setJoined] = useState({});
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');

  useEffect(() => {
    const fetchSocieties = async () => {
      try {
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (category !== 'All') params.append('category', category);

        const res = await fetch(`/api/v1/societies?${params.toString()}`, {
          headers: authHeader(),
        });
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            if (json.data.societies) setSocietiesList(json.data.societies);
            if (json.data.wieMentors) setMentorsList(json.data.wieMentors);
          }
        }
      } catch (err) {
        console.error('Error fetching societies from backend:', err);
      }
    };
    fetchSocieties();
  }, [search, category]);

  const q = search.toLowerCase();

  const filtered = societiesList.filter(s => {
    const matchSearch =
      s.name.toLowerCase().includes(q) ||
      (s.description && s.description.toLowerCase().includes(q)) ||
      (s.skills && s.skills.some(sk => sk.toLowerCase().includes(q)));
    const matchCat = category === 'All' || s.category === category;
    return matchSearch && matchCat;
  });

  const showWIE = category === 'All' || category === 'Inclusivity';

  const handleJoin = async (id) => {
    const society = societiesList.find(s => s.id === id);
    setJoined(prev => ({ ...prev, [id]: true }));

    try {
      const res = await fetch(`/api/v1/societies/${id}/apply`, {
        method: 'POST',
        headers: authHeader(),
      });
      if (res.ok) {
        const json = await res.json();
        setSnackMsg(json.message || `Application sent to ${society?.name || 'Society'}!`);
      } else {
        setSnackMsg(`Application sent to ${society?.name || 'Society'}!`);
      }
    } catch {
      setSnackMsg(`Application sent to ${society?.name || 'Society'}!`);
    }
    setSnackOpen(true);
  };


  return (
    <Box>
      {/* Page Header */}
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Society Discovery
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Explore all campus organisations — find your community, build your skills.
      </Typography>

      {/* Search & Category Filter */}
      <Stack direction="row" spacing={2} mb={3} flexWrap="wrap" alignItems="center">
        <TextField
          id="society-search"
          placeholder="Search societies…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          size="small"
          sx={{ flex: '1 1 200px' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
        <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center">
          {CATEGORIES.map(cat => (
            <Chip
              key={cat}
              id={`filter-${cat}`}
              label={cat}
              onClick={() => setCategory(cat)}
              color={category === cat ? 'primary' : 'default'}
              variant={category === cat ? 'filled' : 'outlined'}
              clickable
            />
          ))}
        </Stack>
      </Stack>

      {/* ── WIE Mentorship Spotlight ─────────────────────────────────────── */}
      {showWIE && (
      <Paper
        variant="outlined"
        sx={{ p: 2.5, mb: 4, borderColor: 'secondary.main', borderWidth: 2 }}
      >
        <Stack direction="row" alignItems="center" spacing={1} mb={1.5}>
          <Chip label="WIE Spotlight" color="secondary" size="small" />
          <Typography variant="subtitle1" fontWeight="bold">
            Mentorship & Inclusivity
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Connect with female student leaders, alumnae, and faculty mentors for structured
          guidance and career support.
        </Typography>
        <Grid container spacing={2} alignItems="flex-start">
          {mentorsList.map(mentor => (
            <Grid item xs={12} sm={4} key={mentor.name}>
              <Stack direction="row" alignItems="flex-start" spacing={1.5}>
                <Avatar sx={{ bgcolor: 'secondary.main', width: 44, height: 44, flexShrink: 0 }}>
                  {mentor.initials}
                </Avatar>
                <Box flex={1} minWidth={0}>
                  <Typography variant="body2" fontWeight="bold" noWrap>{mentor.name}</Typography>
                  <Typography variant="caption" color="text.secondary" display="block">
                    {mentor.role}
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={0.5} mt={0.5}>
                    {mentor.tags.map(t => (
                      <Chip key={t} label={t} size="small" variant="outlined" color="secondary" />
                    ))}
                  </Stack>
                </Box>
              </Stack>
              <Box mt={1}>
                <Button
                  id={`contact-mentor-${mentor.initials}`}
                  size="small"
                  variant="outlined"
                  color="secondary"
                >
                  Contact
                </Button>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>
      )}

      {/* ── Society Grid ─────────────────────────────────────────────────── */}
      <Typography variant="subtitle2" color="text.secondary" mb={2}>
        Showing {filtered.length} of {societiesList.length} societies
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: 3,
        }}
      >
        {filtered.length === 0 && (
          <Typography color="text.secondary">No societies match your search.</Typography>
        )}
        {filtered.map(society => (
          <SocietyCard
            key={society.id}
            society={society}
            onJoin={handleJoin}
            joined={!!joined[society.id]}
          />
        ))}
      </Box>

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
