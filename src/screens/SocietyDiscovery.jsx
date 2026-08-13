import { useState, useEffect } from 'react';
import { fetchApi, authHeader } from '../utils/api';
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

const CATEGORIES = ['All', 'Technical', 'Inclusivity', 'Business', 'Sports'];

// ── Society Card ───────────────────────────────────────────────────────────────
function SocietyCard({ society, onJoin, joined }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card
      variant="outlined"
      sx={{
        minHeight: expanded ? 'auto' : 380,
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
      <CardHeader
        sx={{ p: 2.5, pb: 1.5 }}
        avatar={
          <Avatar sx={{ bgcolor: society.color, fontWeight: 'bold', width: 44, height: 44 }}>
            {(() => {
              const parts = (society.shortName || society.name).split(' ');
              const tag = parts[parts.length - 1];
              return tag.length <= 4 ? tag : tag.slice(0, 2);
            })()}
          </Avatar>
        }
        title={<Typography variant="subtitle1" fontWeight="bold">{society.name}</Typography>}
        subheader={
          <Stack direction="row" spacing={0.8} mt={0.8} flexWrap="wrap" useFlexGap sx={{ rowGap: 0.5 }}>
            <Chip label={society.category} size="small" variant="outlined" />
            <Chip label={`${society.memberCount || 100} members`} size="small" variant="outlined" />
            {society.isWIE && <Chip label="WIE" size="small" color="secondary" />}
          </Stack>
        }
      />

      <CardContent sx={{ flex: 1, px: 2.5, py: 1.5 }}>
        <Typography variant="body2" color="text.secondary" mb={2} sx={{ lineHeight: 1.6 }}>
          {society.description}
        </Typography>

        {/* ExCom Avatars */}
        {society.excom && (
          <Box mb={2}>
            <Typography variant="caption" color="text.secondary" display="block" fontWeight={600} mb={0.8}>
              Executive Committee
            </Typography>
            <AvatarGroup max={4} sx={{ justifyContent: 'flex-start',
              '& .MuiAvatar-root': { width: 30, height: 30, fontSize: 12 } }}>
              {society.excom.map(m => (
                <Avatar key={m.name} sx={{ width: 30, height: 30, fontSize: 12, bgcolor: society.color }}>
                  {m.initials}
                </Avatar>
              ))}
            </AvatarGroup>
          </Box>
        )}

        {/* Skills chips */}
        {society.skills && (
          <Box mb={1}>
            <Typography variant="caption" color="text.secondary" display="block" fontWeight={600} mb={0.8}>
              Skills you'll gain
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={0.8}>
              {society.skills.map(s => (
                <Chip key={s} label={s} size="small" variant="outlined" color="secondary" sx={{ py: 0.2 }} />
              ))}
            </Stack>
          </Box>
        )}

        {/* Expandable details */}
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <Divider sx={{ my: 2 }} />

          {/* ExCom roster */}
          {society.excom && (
            <Box mb={1.5}>
              <Typography variant="caption" color="text.secondary" display="block" fontWeight={600} mb={0.8}>
                Committee Members
              </Typography>
              <List dense disablePadding sx={{ mb: 1 }}>
                {society.excom.map(m => (
                  <ListItem key={m.name} disablePadding sx={{ py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <Avatar sx={{ width: 22, height: 22, fontSize: 10, bgcolor: society.color }}>
                        {m.initials}
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={m.name}
                      secondary={m.role}
                      primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                      secondaryTypographyProps={{ variant: 'caption' }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}

          {/* Past events */}
          {society.pastEvents && (
            <Box>
              <Typography variant="caption" color="text.secondary" display="block" fontWeight={600} mb={0.8}>
                Past Events
              </Typography>
              <List dense disablePadding>
                {society.pastEvents.map(ev => (
                  <ListItem key={ev} disablePadding sx={{ py: 0.3 }}>
                    <ListItemIcon sx={{ minWidth: 28 }}>
                      <CheckCircleOutlineIcon fontSize="small" color="success" />
                    </ListItemIcon>
                    <ListItemText primary={ev} primaryTypographyProps={{ variant: 'body2' }} />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}
        </Collapse>
      </CardContent>

      <CardActions sx={{ justifyContent: 'space-between', px: 2.5, pb: 2.5, pt: 1 }}>
        <Button
          id={`expand-society-${society.id}`}
          size="small"
          endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          onClick={() => setExpanded(prev => !prev)}
          sx={{ textTransform: 'none', fontWeight: 600 }}
        >
          {expanded ? 'Show Less' : 'View Details'}
        </Button>
        <Button
          id={`join-society-${society.id}`}
          size="small"
          variant="contained"
          disabled={joined}
          onClick={() => onJoin(society.id)}
          sx={{ px: 2, py: 0.8, fontWeight: 700, textTransform: 'none', borderRadius: 2 }}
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

        const res = await fetchApi(`/societies?${params.toString()}`, {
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
      const res = await fetchApi(`/societies/${id}/apply`, {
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
    <Box sx={{ pb: 4 }}>
      {/* Page Header */}
      <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: -0.5 }} gutterBottom>
        Society Discovery
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3.5}>
        Explore all campus organisations — find your community, build your skills.
      </Typography>

      {/* Search & Category Filter */}
      <Stack direction="row" spacing={2.5} mb={4} flexWrap="wrap" alignItems="center">
        <TextField
          id="society-search"
          placeholder="Search societies…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          size="small"
          sx={{ flex: '1 1 240px' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
        <Stack direction="row" spacing={1.2} flexWrap="wrap" alignItems="center">
          {CATEGORIES.map(cat => (
            <Chip
              key={cat}
              id={`filter-${cat}`}
              label={cat}
              onClick={() => setCategory(cat)}
              color={category === cat ? 'primary' : 'default'}
              variant={category === cat ? 'filled' : 'outlined'}
              clickable
              sx={{ px: 1, py: 0.5, fontWeight: 600 }}
            />
          ))}
        </Stack>
      </Stack>

      {/* ── WIE Mentorship Spotlight Box with generous padding ───────────── */}
      {showWIE && (
        <Paper
          variant="outlined"
          sx={{
            p: { xs: 3, sm: 3.5 },
            mb: 4.5,
            borderColor: 'secondary.main',
            borderWidth: 2,
            borderRadius: 3,
            bgcolor: 'rgba(123, 31, 162, 0.04)'
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1.5} mb={2}>
            <Chip label="WIE Spotlight" color="secondary" size="small" sx={{ fontWeight: 700, px: 0.5 }} />
            <Typography variant="h6" fontWeight={700}>
              Mentorship & Inclusivity
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Connect with female student leaders, alumnae, and faculty mentors for structured guidance and career support.
          </Typography>
          
          <Grid container spacing={3} alignItems="stretch">
            {mentorsList.map(mentor => (
              <Grid item xs={12} sm={6} md={4} key={mentor.name}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2.5,
                    height: '100%',
                    borderRadius: 2.5,
                    display: 'flex',
                    flexDirection: 'column',
                    justify: 'space-between',
                    bgcolor: 'background.paper',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.1)'
                  }}
                >
                  <Box>
                    <Stack direction="row" alignItems="flex-start" spacing={2} mb={1.5}>
                      <Avatar sx={{ bgcolor: 'secondary.main', width: 48, height: 48, flexShrink: 0, fontWeight: 700 }}>
                        {mentor.initials}
                      </Avatar>
                      <Box flex={1} minWidth={0}>
                        <Typography variant="subtitle2" fontWeight={700} noWrap>{mentor.name}</Typography>
                        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.3, lineHeight: 1.3 }}>
                          {mentor.role}
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack direction="row" flexWrap="wrap" gap={0.8} mt={1} mb={2}>
                      {mentor.tags.map(t => (
                        <Chip key={t} label={t} size="small" variant="outlined" color="secondary" sx={{ fontSize: '0.72rem', py: 0.2 }} />
                      ))}
                    </Stack>
                  </Box>

                  <Button
                    id={`contact-mentor-${mentor.initials}`}
                    size="small"
                    variant="outlined"
                    color="secondary"
                    fullWidth
                    sx={{ textTransform: 'none', fontWeight: 700, py: 0.8, borderRadius: 2 }}
                  >
                    Contact Mentor
                  </Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>
      )}

      {/* ── Society Grid ─────────────────────────────────────────────────── */}
      <Typography variant="subtitle2" color="text.secondary" mb={2.5} fontWeight={600}>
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
          gap: 3.5,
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
