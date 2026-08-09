import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
import DescriptionIcon from '@mui/icons-material/Description';
import LogoutIcon from '@mui/icons-material/Logout';

export default function ProfilePopup({ anchorEl, open, onClose }) {
  const navigate = useNavigate();

  const handleNav = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: 260, mt: 1 } }}
    >
      {/* Profile Header */}
      <Box sx={{ px: 2, py: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar sx={{ width: 48, height: 48 }}>JD</Avatar>
        <Box>
          <Typography variant="subtitle2" fontWeight="bold">Jane Doe</Typography>
          <Typography variant="caption" color="text.secondary">jane@wusl.ac.lk</Typography>
          <Box mt={0.5}>
            <Chip label="Gold Member" size="small" color="warning" />
          </Box>
        </Box>
      </Box>

      <Divider />

      <List dense disablePadding>
        <ListItemButton onClick={() => handleNav('/profile')}>
          <ListItemIcon><AccountCircleIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="My Profile" />
        </ListItemButton>
        <ListItemButton onClick={() => handleNav('/settings')}>
          <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="Account Settings" />
        </ListItemButton>
        <ListItemButton onClick={() => handleNav('/badges')}>
          <ListItemIcon><DescriptionIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="My Portfolio" />
        </ListItemButton>
      </List>

      <Divider />

      <MenuItem sx={{ color: 'error.main' }}>
        <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
        Logout
      </MenuItem>
    </Menu>
  );
}
