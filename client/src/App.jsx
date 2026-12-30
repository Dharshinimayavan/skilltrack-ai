import { Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout.jsx';
import Landing from './pages/public/Landing.jsx';
import ComingSoon from './pages/public/ComingSoon.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import GuestRoute from './routes/GuestRoute.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import ForgotPassword from './pages/auth/ForgotPassword.jsx';
import Overview from './pages/app/Overview.jsx';
import AppLayout from './layouts/AppLayout.jsx';
import Profile from './pages/app/Profile.jsx';
import Assessment from './pages/app/Assessment.jsx';
import Analysis from './pages/app/Analysis.jsx';
import Recommendations from './pages/app/Recommendations.jsx';
import SkillGap from './pages/app/SkillGap.jsx';
import Roadmap from './pages/app/Roadmap.jsx';
import Progress from './pages/app/Progress.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/app" element={<Overview />} />
          <Route path="/app/analysis" element={<Analysis />} />
          <Route path="/app/careers" element={<Recommendations />} />
          <Route path="/app/gap" element={<SkillGap />} />
          <Route path="/app/roadmap" element={<Roadmap />} />
          <Route path="/app/progress" element={<Progress />} />
          <Route path="/app/profile" element={<Profile />} />
          <Route path="/app/skills" element={<Assessment />} />
        </Route>
      </Route>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="*" element={<ComingSoon />} />
      </Route>
    </Routes>
  );
}
