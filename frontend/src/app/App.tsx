import { Routes, Route } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../features/auth/AuthPage';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { AdminSubjectsPage } from '../pages/admin/AdminSubjectsPage';
import { StudentDashboardPage } from '../pages/student/StudentDashboardPage';
import { ProtectedRoute } from '../routes/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/admin/subjects" element={<AdminSubjectsPage />} />
      </Route>
      <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'STUDENT']} />}>
        <Route path="/student" element={<StudentDashboardPage />} />
      </Route>
    </Routes>
  );
}

export default App;
