import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import ProtectedRoute from '@/features/authentication/ProtectedRoute';
import PublicLayout from '@/layouts/PublicLayout';
import AuthLayout from '@/layouts/AuthLayout';
import StudentLayout from '@/layouts/StudentLayout';
import AdminLayout from '@/layouts/AdminLayout';
import { Loading } from '@/components/common/States';
import LandingPage from '@/pages/public/LandingPage';
import NotFoundPage from '@/pages/public/NotFoundPage';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import StudentDashboard from '@/pages/student/DashboardPage';
import SubmitComplaintPage from '@/pages/student/SubmitComplaintPage';
import MyComplaintsPage from '@/pages/student/MyComplaintsPage';
import ComplaintDetailsPage from '@/pages/student/ComplaintDetailsPage';
import TrackingPage from '@/pages/student/TrackingPage';
import NotificationsPage from '@/pages/student/NotificationsPage';
import ProfilePage from '@/pages/student/ProfilePage';
import AdminComplaintsPage from '@/pages/admin/ComplaintsPage';
import AdminComplaintPage from '@/pages/admin/ComplaintManagePage';

// Charts are heavy, so the admin dashboard loads on demand.
const AdminDashboard = lazy(() => import('@/pages/admin/DashboardPage'));

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<LandingPage />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="login" element={<LoginPage key="student" portal="student" />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="admin/login" element={<LoginPage key="admin" portal="admin" />} />
        </Route>
        <Route path="student" element={<ProtectedRoute role="student"><StudentLayout /></ProtectedRoute>}>
          <Route index element={<StudentDashboard />} />
          <Route path="submit" element={<SubmitComplaintPage />} />
          <Route path="complaints" element={<MyComplaintsPage />} />
          <Route path="complaints/:id" element={<ComplaintDetailsPage />} />
          <Route path="tracking" element={<TrackingPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
        <Route path="admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="complaints" element={<AdminComplaintsPage />} />
          <Route path="complaints/:id" element={<AdminComplaintPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
