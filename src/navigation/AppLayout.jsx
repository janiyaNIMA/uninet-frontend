import { useState } from 'react';
import Box from '@mui/material/Box';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

const DRAWER_WIDTH = 240;
const MINI_WIDTH = 56;

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggle = () => setSidebarOpen(prev => !prev);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header onToggleSidebar={toggle} />

      <Box sx={{ display: 'flex', flex: 1 }}>
        <Sidebar open={sidebarOpen} onClose={toggle} variant="permanent" />

        {/* Main content shifts based on sidebar width */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            width: `calc(100% - ${sidebarOpen ? DRAWER_WIDTH : MINI_WIDTH}px)`,
            transition: 'width 0.2s',
          }}
        >
          <Outlet />
        </Box>
      </Box>

      <Footer />
    </Box>
  );
}
