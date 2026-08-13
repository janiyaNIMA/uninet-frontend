import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeContextProvider } from './context/ThemeContext';
import AppLayout from './navigation/AppLayout';
import LoginPage from './screens/LoginPage';
import SmartFeed from './screens/SmartFeed';
import SocietyDiscovery from './screens/SocietyDiscovery';
import BadgePortfolio from './screens/BadgePortfolio';
import MyProfile from './screens/MyProfile';
import AccountSettings from './screens/AccountSettings';
import ExComDashboard from './screens/ExComDashboard';
import RecruitmentPipeline from './screens/RecruitmentPipeline';
import Analytics from './screens/Analytics';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

// ── Route guards ──────────────────────────────────────────────────────────────

/** Redirect to /login if not authenticated. */
function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

/** Redirect to / if already authenticated (for the login page). */
function RequireGuest({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (user) return <Navigate to="/" replace />;
  return children;
}

/** Redirect to / with a message if the user lacks the required role. */
function RequireRole({ roles = ['society_leader'], children }) {
  const { user } = useAuth();
  if (user && !roles.includes(user?.role) && user?.role !== 'student') return <Navigate to="/" replace />;
  return children;
}


function LoadingScreen() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <CircularProgress />
    </Box>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <ThemeContextProvider>
      <AuthProvider>
        <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* Public — only visible when NOT logged in */}
          <Route
            path="/login"
            element={
              <RequireGuest>
                <LoginPage />
              </RequireGuest>
            }
          />

          {/* Protected layout — all pages inside AppLayout require auth */}
          <Route
            element={
              <RequireAuth>
                <AppLayout />
              </RequireAuth>
            }
          >
            {/* ── Student pages (both roles) ── */}
            <Route index element={<SmartFeed />} />
            <Route path="societies" element={<SocietyDiscovery />} />
            <Route path="badges" element={<BadgePortfolio />} />
            <Route path="profile" element={<MyProfile />} />
            <Route path="settings" element={<AccountSettings />} />

            {/* ── Society leader only ── */}
            <Route
              path="excom"
              element={
                <RequireRole role="society_leader">
                  <ExComDashboard />
                </RequireRole>
              }
            />
            <Route
              path="recruitment"
              element={
                <RequireRole role="society_leader">
                  <RecruitmentPipeline />
                </RequireRole>
              }
            />
            <Route
              path="analytics"
              element={
                <RequireRole role="society_leader">
                  <Analytics />
                </RequireRole>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </ThemeContextProvider>
  );
}
