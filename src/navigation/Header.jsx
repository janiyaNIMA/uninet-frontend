import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ProfilePopup from './ProfilePopup';

export default function Header({ onToggleSidebar }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const { user } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : (user?.username?.[0] || '?').toUpperCase();

  const handleAvatarClick = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <AppBar position="sticky" color="default" elevation={1} sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          {/* Sidebar toggle */}
          <IconButton edge="start" onClick={onToggleSidebar} sx={{ mr: 1 }} aria-label="toggle sidebar">
            <MenuIcon />
          </IconButton>

          {/* Branding */}
          <Typography variant="h6" noWrap sx={{ fontWeight: 'bold', mr: { xs: 1, sm: 3 }, fontSize: { xs: 18, sm: 20 } }}>
            Uninet
          </Typography>

          {/* Search bar */}
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', bgcolor: 'action.hover', borderRadius: 1, px: 1, flex: 1, maxWidth: 400 }}>
            <SearchIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
            <InputBase placeholder="Search events, societies…" fullWidth inputProps={{ 'aria-label': 'search' }} />
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton aria-label="notifications">
              <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Profile Avatar */}
          <Tooltip title="Account">
            <IconButton onClick={handleAvatarClick} aria-label="open profile menu" sx={{ ml: 1 }}>
              <Avatar sx={{ width: 32, height: 32 }}>{initials}</Avatar>
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <ProfilePopup anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose} />
    </>
  );
}
