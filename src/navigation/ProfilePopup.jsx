import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LogoutIcon from '@mui/icons-material/Logout';

export default function ProfilePopup({ anchorEl, open, onClose }) {
  const navigate    = useNavigate();
  const { user, logout, isSocietyLeader } = useAuth();

  const handleNav = (path) => {
    onClose();
    navigate(path);
  };

  const handleLogout = () => {
    onClose();
    logout();
    navigate('/login', { replace: true });
  };

  // Build initials from name
  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : (user?.username?.[0] || '?').toUpperCase();

  const roleLabel   = isSocietyLeader ? 'Society Leader' : 'Student';
  const roleColor   = isSocietyLeader ? 'warning' : 'primary';

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: 260, mt: 1, borderRadius: 3 } }}
    >
      {/* Profile Header */}
      <Box sx={{ px: 2, py: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar sx={{ width: 48, height: 48, bgcolor: isSocietyLeader ? 'warning.main' : 'primary.main', fontWeight: 700 }}>
          {initials}
        </Avatar>
        <Box>
          <Typography variant="subtitle2" fontWeight="bold">{user?.name || user?.username}</Typography>
          <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
          <Box mt={0.5}>
            <Chip label={roleLabel} size="small" color={roleColor} />
          </Box>
        </Box>
      </Box>

      <Divider />

      <List dense disablePadding>
        <ListItemButton onClick={() => handleNav('/profile')}>
          <ListItemIcon><AccountCircleIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="My Profile" />
        </ListItemButton>
        <ListItemButton onClick={() => handleNav('/badges')}>
          <ListItemIcon><EmojiEventsIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="Badge Portfolio" />
        </ListItemButton>
        <ListItemButton onClick={() => handleNav('/settings')}>
          <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="Account Settings" />
        </ListItemButton>
      </List>

      <Divider />

      <MenuItem onClick={handleLogout} sx={{ color: 'error.main', py: 1.2 }}>
        <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
        Sign Out
      </MenuItem>
    </Menu>
  );
}
