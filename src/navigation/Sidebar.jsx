import { useLocation, useNavigate } from 'react-router-dom';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import HomeIcon from '@mui/icons-material/Home';
import ExploreIcon from '@mui/icons-material/Explore';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';

const DRAWER_WIDTH = 240;

const studentLinks = [
  { label: 'Smart Feed', icon: <HomeIcon />, path: '/' },
  { label: 'Society Discovery', icon: <ExploreIcon />, path: '/societies' },
  { label: 'Badge Portfolio', icon: <EmojiEventsIcon />, path: '/badges' },
];

const commonLinks = [
  { label: 'My Profile', icon: <AccountCircleIcon />, path: '/profile' },
  { label: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

const excomLinks = [
  { label: 'ExCom Dashboard', icon: <DashboardIcon />, path: '/excom' },
  { label: 'Recruitment Pipeline', icon: <PeopleIcon />, path: '/recruitment' },
  { label: 'Analytics', icon: <BarChartIcon />, path: '/analytics' },
];

export default function Sidebar({ open, onClose, variant }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (path) => {
    navigate(path);
    if (variant === 'temporary') onClose();
  };

  const NavItem = ({ item }) => (
    <ListItem disablePadding>
      <ListItemButton
        selected={location.pathname === item.path}
        onClick={() => handleNav(item.path)}
      >
        <ListItemIcon>{item.icon}</ListItemIcon>
        {open && <ListItemText primary={item.label} />}
      </ListItemButton>
    </ListItem>
  );

  const drawerContent = (
    <Box sx={{ overflow: 'auto' }}>
      <Toolbar sx={{ justifyContent: 'flex-end' }}>
        <IconButton onClick={onClose}><ChevronLeftIcon /></IconButton>
      </Toolbar>
      <Divider />

      <List subheader={open ? <ListSubheader>Student View</ListSubheader> : null}>
        {studentLinks.map(item => <NavItem key={item.path} item={item} />)}
      </List>

      <Divider />

      <List subheader={open ? <ListSubheader>Account</ListSubheader> : null}>
        {commonLinks.map(item => <NavItem key={item.path} item={item} />)}
      </List>

      <Divider />

      <List subheader={open ? <ListSubheader>ExCom Management</ListSubheader> : null}>
        {excomLinks.map(item => <NavItem key={item.path} item={item} />)}
      </List>
    </Box>
  );

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      sx={{
        width: open ? DRAWER_WIDTH : 56,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: open ? DRAWER_WIDTH : 56,
          boxSizing: 'border-box',
          overflowX: 'hidden',
          transition: 'width 0.2s',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
}
