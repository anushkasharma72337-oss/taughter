import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/lib/hooks/use-auth';
import { ThemeProvider } from '@/components/theme-provider';
import { LoadingScreen } from '@/components/shared/loading-screen';

import { OwnerLayout } from '@/components/layouts/owner-layout';
import { TeacherLayout } from '@/components/layouts/teacher-layout';
import { StudentLayout } from '@/components/layouts/student-layout';
import { ParentLayout } from '@/components/layouts/parent-layout';
import { AuthLayout } from '@/components/layouts/auth-layout';

import { LandingPage } from '@/pages/landing';
import { LoginPage } from '@/pages/auth/login';
import { SignupPage } from '@/pages/auth/signup';
import { ForgotPasswordPage } from '@/pages/auth/forgot-password';
import { ResetPasswordPage } from '@/pages/auth/reset-password';
import { OnboardingWizard } from '@/pages/onboarding';

import { OwnerDashboard } from '@/pages/owner/dashboard';
import { StudentManagement } from '@/pages/owner/students';
import { TeacherManagement } from '@/pages/owner/teachers';
import { BatchManagement } from '@/pages/owner/batches';
import { AttendanceManagement } from '@/pages/owner/attendance';
import { HomeworkManagement } from '@/pages/owner/homework';
import { NoticeManagement } from '@/pages/owner/notices';
import { FeeManagement } from '@/pages/owner/fees';
import { Reports } from '@/pages/owner/reports';
import { InstituteSettings } from '@/pages/owner/settings';

import { TeacherDashboard } from '@/pages/teacher/dashboard';
import { TeacherBatches } from '@/pages/teacher/batches';
import { TeacherAttendance } from '@/pages/teacher/attendance';
import { TeacherHomework } from '@/pages/teacher/homework';

import { StudentDashboard } from '@/pages/student/dashboard';
import { StudentAttendance } from '@/pages/student/attendance';
import { StudentHomework } from '@/pages/student/homework';
import { StudentFees } from '@/pages/student/fees';
import { StudentNotices } from '@/pages/student/notices';
import { StudentProfile } from '@/pages/student/profile';

import { ParentDashboard } from '@/pages/parent/dashboard';
import { ParentChildren } from '@/pages/parent/children';
import { ParentChildView } from '@/pages/parent/child-view';

function App() {
    const { user, loading } = useAuth();

    if (loading) {
        return <LoadingScreen />;
    }

    return (
        <ThemeProvider defaultTheme="light" storageKey="coachinghub-theme">
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route element={<AuthLayout />}>
                    <Route path="/auth/login" element={<LoginPage />} />
                    <Route path="/auth/signup" element={<SignupPage />} />
                    <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
                    <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
                </Route>

                {user && (
                    <>
                        <Route path="/onboarding/*" element={<OnboardingWizard />} />
                        {user.role === 'owner' && (
                            <Route element={<OwnerLayout />}>
                                <Route path="/dashboard" element={<OwnerDashboard />} />
                                <Route path="/dashboard/students/*" element={<StudentManagement />} />
                                <Route path="/dashboard/teachers/*" element={<TeacherManagement />} />
                                <Route path="/dashboard/batches/*" element={<BatchManagement />} />
                                <Route path="/dashboard/attendance/*" element={<AttendanceManagement />} />
                                <Route path="/dashboard/homework/*" element={<HomeworkManagement />} />
                                <Route path="/dashboard/notices/*" element={<NoticeManagement />} />
                                <Route path="/dashboard/fees/*" element={<FeeManagement />} />
                                <Route path="/dashboard/reports" element={<Reports />} />
                                <Route path="/dashboard/settings/*" element={<InstituteSettings />} />
                            </Route>
                        )}
                        {user.role === 'teacher' && (
                            <Route element={<TeacherLayout />}>
                                <Route path="/teacher" element={<TeacherDashboard />} />
                                <Route path="/teacher/batches/*" element={<TeacherBatches />} />
                                <Route path="/teacher/attendance/*" element={<TeacherAttendance />} />
                                <Route path="/teacher/homework/*" element={<TeacherHomework />} />
                            </Route>
                        )}
                        {user.role === 'student' && (
                            <Route element={<StudentLayout />}>
                                <Route path="/student" element={<StudentDashboard />} />
                                <Route path="/student/attendance" element={<StudentAttendance />} />
                                <Route path="/student/homework" element={<StudentHomework />} />
                                <Route path="/student/fees" element={<StudentFees />} />
                                <Route path="/student/notices" element={<StudentNotices />} />
                                <Route path="/student/profile" element={<StudentProfile />} />
                            </Route>
                        )}
                        {user.role === 'parent' && (
                            <Route element={<ParentLayout />}>
                                <Route path="/parent" element={<ParentDashboard />} />
                                <Route path="/parent/children" element={<ParentChildren />} />
                                <Route path="/parent/children/:id" element={<ParentChildView />} />
                            </Route>
                        )}
                    </>
                )}

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </ThemeProvider>
    );
}

export default App;
