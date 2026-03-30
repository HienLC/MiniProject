import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import MainLayout from '../layouts/MainLayout';
import LoginPage from '../pages/LoginPage';
import StudentPage from '../pages/StudentPage';
import TeacherPage from '../pages/TeacherPage';
import SubjectPage from '../pages/SubjectPage';
import ChapterPage from '../pages/ChapterPage';
import ProfilePage from '../pages/ProfilePage';
import ChangePasswordPage from '../pages/ChangePasswordPage';

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage />} />

                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <MainLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Navigate to="/students" replace />} />
                    <Route path="students" element={<StudentPage />} />
                    <Route path="teachers" element={<TeacherPage />} />
                    <Route path="subjects" element={<SubjectPage />} />
                    <Route path="chapters" element={<ChapterPage />} />
                    <Route path="profile" element={<ProfilePage />} />
                    <Route path="change-password" element={<ChangePasswordPage />} />
                </Route>

                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;