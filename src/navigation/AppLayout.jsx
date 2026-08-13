import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

const DRAWER_WIDTH = 240;
const MINI_WIDTH = 56;

export default function AppLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  useEffect(() => {
    setSidebarOpen(!isMobile);
  }, [isMobile]);

  const toggle = () => setSidebarOpen(prev => !prev);

  const mainWidth = isMobile
    ? '100%'
    : `calc(100% - ${sidebarOpen ? DRAWER_WIDTH : MINI_WIDTH}px)`;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%', overflowX: 'hidden' }}>
      <Header onToggleSidebar={toggle} />

      <Box sx={{ display: 'flex', flex: 1, width: '100%' }}>
        <Sidebar
          open={sidebarOpen}
          onClose={toggle}
          variant={isMobile ? 'temporary' : 'permanent'}
        />

        {/* Main content shifts based on sidebar width */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 2.5, sm: 3.5, md: 4.5 },
            width: mainWidth,
            maxWidth: '100%',
            transition: 'width 0.2s',
            boxSizing: 'border-box',
          }}
        >

          <Outlet />
        </Box>
      </Box>

      <Footer />
    </Box>
  );
}
