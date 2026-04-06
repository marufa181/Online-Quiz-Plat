import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import PublicOnlyRoute from './PublicOnlyRoute';
import AppShell from '../components/layout/AppShell';
import AuthLayout from '../components/layout/AuthLayout';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import StudentDashboardPage from '../pages/StudentDashboardPage';
import QuizAttemptPage from '../pages/QuizAttemptPage';
import StudentHistoryPage from '../pages/StudentHistoryPage';
import StudentResultsPage from '../pages/StudentResultsPage';
import TeacherDashboardPage from '../pages/TeacherDashboardPage';
import QuizBuilderPage from '../pages/QuizBuilderPage';
import QuizListPage from '../pages/QuizListPage';
import QuizAnalyticsPage from '../pages/QuizAnalyticsPage';
import NotFoundPage from '../pages/NotFoundPage';
import HomeRedirect from './HomeRedirect';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/dashboard" element={<StudentDashboardPage />} />
          <Route path="/quiz/:quizId/attempt" element={<QuizAttemptPage />} />
          <Route path="/history" element={<StudentHistoryPage />} />
          <Route path="/results/:attemptId" element={<StudentResultsPage />} />
          <Route path="/teacher" element={<TeacherDashboardPage />} />
          <Route path="/teacher/quizzes" element={<QuizListPage />} />
          <Route path="/teacher/quizzes/new" element={<QuizBuilderPage />} />
          <Route path="/teacher/quizzes/:quizId/edit" element={<QuizBuilderPage />} />
          <Route path="/teacher/quizzes/:quizId/analytics" element={<QuizAnalyticsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
