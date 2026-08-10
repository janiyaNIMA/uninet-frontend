/**
 * LoginPage — full-screen, premium login / register screen.
 * Unauthenticated users land here. After login they are redirected to /.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import SchoolIcon from '@mui/icons-material/School';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';

export default function LoginPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab]           = useState(0); // 0 = login, 1 = register
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  // login fields
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  // register fields
  const [regForm, setRegForm] = useState({ name: '', username: '', email: '', password: '' });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(loginForm.username, loginForm.password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (regForm.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await register(regForm.name, regForm.username, regForm.email, regForm.password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        p: 2,
      }}
    >
      {/* Decorative blobs */}
      <Box sx={{
        position: 'fixed', top: -80, left: -80, width: 300, height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <Box sx={{
        position: 'fixed', bottom: -100, right: -60, width: 380, height: 380,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <Card
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 440,
          borderRadius: 4,
          backdropFilter: 'blur(20px)',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
          color: '#fff',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          {/* Brand */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Box sx={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: 64, height: 64, borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              mb: 2,
              boxShadow: '0 8px 24px rgba(99,102,241,0.4)',
            }}>
              <SchoolIcon sx={{ fontSize: 32, color: '#fff' }} />
            </Box>
            <Typography variant="h5" fontWeight={800} letterSpacing={-0.5}>
              UniNet
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.55)', mt: 0.5 }}>
              Campus Society & Events Platform
            </Typography>
          </Box>

          {/* Tabs */}
          <Tabs
            value={tab}
            onChange={(_, v) => { setTab(v); setError(''); }}
            variant="fullWidth"
            sx={{
              mb: 3,
              '& .MuiTab-root': { color: 'rgba(255,255,255,0.5)', fontWeight: 600, textTransform: 'none' },
              '& .Mui-selected': { color: '#a5b4fc !important' },
              '& .MuiTabs-indicator': { backgroundColor: '#6366f1', height: 3, borderRadius: 2 },
            }}
          >
            <Tab label="Sign In" id="tab-login" aria-controls="tabpanel-login" />
            <Tab label="Register" id="tab-register" aria-controls="tabpanel-register" />
          </Tabs>

          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2, fontSize: 13 }}>
              {error}
            </Alert>
          )}

          {/* ── LOGIN FORM ── */}
          {tab === 0 && (
            <Box component="form" onSubmit={handleLoginSubmit} id="tabpanel-login" role="tabpanel">
              <TextField
                fullWidth required
                label="Username"
                value={loginForm.username}
                onChange={e => setLoginForm(p => ({ ...p, username: e.target.value }))}
                id="login-username"
                autoComplete="username"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon sx={{ color: 'rgba(255,255,255,0.4)', fontSize: 18 }} />
                    </InputAdornment>
                  ),
                }}
                sx={inputSx}
              />
              <TextField
                fullWidth required
                label="Password"
                type={showPw ? 'text' : 'password'}
                value={loginForm.password}
                onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
                id="login-password"
                autoComplete="current-password"
                sx={{ ...inputSx, mt: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: 'rgba(255,255,255,0.4)', fontSize: 18 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPw(p => !p)} edge="end" size="small" sx={{ color: 'rgba(255,255,255,0.4)' }}>
                        {showPw ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                id="btn-login"
                sx={submitBtnSx}
              >
                {loading ? <CircularProgress size={22} sx={{ color: '#fff' }} /> : 'Sign In'}
              </Button>

              {/* Demo credentials hint */}
              <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.1)' }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.35)' }}>demo accounts</Typography>
              </Divider>
              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                <DemoChip label="student" onClick={() => setLoginForm({ username: 'jane', password: 'student123' })} />
                <DemoChip label="society leader" onClick={() => setLoginForm({ username: 'leader', password: 'leader123' })} color="secondary" />
              </Box>
            </Box>
          )}

          {/* ── REGISTER FORM ── */}
          {tab === 1 && (
            <Box component="form" onSubmit={handleRegisterSubmit} id="tabpanel-register" role="tabpanel">
              <TextField
                fullWidth required
                label="Full Name"
                value={regForm.name}
                onChange={e => setRegForm(p => ({ ...p, name: e.target.value }))}
                id="reg-name"
                autoComplete="name"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon sx={{ color: 'rgba(255,255,255,0.4)', fontSize: 18 }} />
                    </InputAdornment>
                  ),
                }}
                sx={inputSx}
              />
              <TextField
                fullWidth required
                label="Username"
                value={regForm.username}
                onChange={e => setRegForm(p => ({ ...p, username: e.target.value }))}
                id="reg-username"
                autoComplete="username"
                sx={{ ...inputSx, mt: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon sx={{ color: 'rgba(255,255,255,0.4)', fontSize: 18 }} />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth required
                type="email"
                label="Email"
                value={regForm.email}
                onChange={e => setRegForm(p => ({ ...p, email: e.target.value }))}
                id="reg-email"
                autoComplete="email"
                sx={{ ...inputSx, mt: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={{ color: 'rgba(255,255,255,0.4)', fontSize: 18 }} />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth required
                label="Password"
                type={showPw ? 'text' : 'password'}
                value={regForm.password}
                onChange={e => setRegForm(p => ({ ...p, password: e.target.value }))}
                id="reg-password"
                autoComplete="new-password"
                sx={{ ...inputSx, mt: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: 'rgba(255,255,255,0.4)', fontSize: 18 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPw(p => !p)} edge="end" size="small" sx={{ color: 'rgba(255,255,255,0.4)' }}>
                        {showPw ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', display: 'block', mt: 1 }}>
                New accounts start as <strong>student</strong>. Promotion to society leader is granted by an admin.
              </Typography>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                id="btn-register"
                sx={submitBtnSx}
              >
                {loading ? <CircularProgress size={22} sx={{ color: '#fff' }} /> : 'Create Account'}
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}

// ── Shared styles ─────────────────────────────────────────────────────────────

const inputSx = {
  '& .MuiOutlinedInput-root': {
    color: '#fff',
    borderRadius: 2,
    '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' },
    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
    '&.Mui-focused fieldset': { borderColor: '#6366f1' },
  },
  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.5)' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#a5b4fc' },
};

const submitBtnSx = {
  mt: 3,
  py: 1.4,
  borderRadius: 2,
  fontWeight: 700,
  fontSize: 15,
  textTransform: 'none',
  letterSpacing: 0.3,
  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  boxShadow: '0 8px 24px rgba(99,102,241,0.4)',
  '&:hover': {
    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
    boxShadow: '0 12px 28px rgba(99,102,241,0.5)',
    transform: 'translateY(-1px)',
  },
  transition: 'all 0.2s ease',
};

function DemoChip({ label, onClick, color = 'primary' }) {
  return (
    <Chip
      label={label}
      size="small"
      onClick={onClick}
      clickable
      sx={{
        background: color === 'secondary' ? 'rgba(139,92,246,0.2)' : 'rgba(99,102,241,0.2)',
        color: color === 'secondary' ? '#c4b5fd' : '#a5b4fc',
        border: `1px solid ${color === 'secondary' ? 'rgba(139,92,246,0.3)' : 'rgba(99,102,241,0.3)'}`,
        fontSize: 11,
        cursor: 'pointer',
        '&:hover': { background: color === 'secondary' ? 'rgba(139,92,246,0.35)' : 'rgba(99,102,241,0.35)' },
      }}
    />
  );
}
