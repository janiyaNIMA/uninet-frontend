import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import AppLayout from './navigation/AppLayout';
import SmartFeed from './screens/SmartFeed';
import SocietyDiscovery from './screens/SocietyDiscovery';
import BadgePortfolio from './screens/BadgePortfolio';
import MyProfile from './screens/MyProfile';
import AccountSettings from './screens/AccountSettings';
import ExComDashboard from './screens/ExComDashboard';
import RecruitmentPipeline from './screens/RecruitmentPipeline';
import Analytics from './screens/Analytics';

// Placeholder screens — to be implemented screen by screen
const Placeholder = ({ name }) => (
  <div style={{ padding: 24 }}>
    <h2>{name}</h2>
    <p>This screen is coming soon.</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <CssBaseline />
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<SmartFeed />} />
          <Route path="societies" element={<SocietyDiscovery />} />
          <Route path="events/:id" element={<Placeholder name="Event Detail" />} />
          <Route path="badges" element={<BadgePortfolio />} />
          <Route path="profile" element={<MyProfile />} />
          <Route path="settings" element={<AccountSettings />} />
          <Route path="excom" element={<ExComDashboard />} />
          <Route path="recruitment" element={<RecruitmentPipeline />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
