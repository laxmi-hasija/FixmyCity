import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import ViewIssueDetail from './pages/ViewIssueDetail';
import ViewAllIssues from './pages/ViewAllIssue';
import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';
import UserDashboard from './pages/UserDashboard';
import ForgotPassword from './components/ForgotPassword';
import ReportIssue from './pages/ReportIssueForm';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import ManageIssues from './pages/Manageissues';
import ManageUsers from './pages/Manageusers';
import ViewReports from './pages/Viewreports';
import {
  ProtectedRoute,
  AdminRoute,
  CitizenRoute,
  GuestRoute,
  FallbackRoute,
} from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes - Accessible by everyone */}
        <Route path='/' element={<Home />} />
        <Route path='/issues' element={<ViewAllIssues />} />
        <Route path='/issue/:id' element={<ViewIssueDetail />} />
        <Route
          path='/my-issues'
          element={<Navigate to='/issues?filter=my' replace />}
        />
        <Route
          path='/view-issues'
          element={<Navigate to='/issues?filter=my' replace />}
        />

        {/* Guest only - If already logged in, redirects to your dashboard */}
        <Route
          path='/login'
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path='/signUp'
          element={
            <GuestRoute>
              <SignUp />
            </GuestRoute>
          }
        />
        <Route
          path='/signup'
          element={
            <GuestRoute>
              <SignUp />
            </GuestRoute>
          }
        />
        <Route
          path='/login/forgotpassword'
          element={
            <GuestRoute>
              <ForgotPassword />
            </GuestRoute>
          }
        />
        <Route
          path='/forgotpassword'
          element={
            <GuestRoute>
              <ForgotPassword />
            </GuestRoute>
          }
        />

        {/* Citizen routes - Only logged in citizens (Admins redirected to /adminDashboard) */}
        <Route
          path='/userDashboard'
          element={
            <CitizenRoute>
              <UserDashboard />
            </CitizenRoute>
          }
        />
        <Route
          path='/reportissue'
          element={
            <CitizenRoute>
              <ReportIssue />
            </CitizenRoute>
          }
        />
        <Route
          path='/reportIssue'
          element={
            <CitizenRoute>
              <ReportIssue />
            </CitizenRoute>
          }
        />

        {/* Profile - Any logged in user (Citizen or Admin) */}
        <Route
          path='/profile'
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Admin only routes - Only logged in admins (Citizens redirected to /userDashboard) */}
        <Route
          path='/adminDashboard'
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path='/manageissues'
          element={
            <AdminRoute>
              <ManageIssues />
            </AdminRoute>
          }
        />
        <Route
          path='/manageusers'
          element={
            <AdminRoute>
              <ManageUsers />
            </AdminRoute>
          }
        />
        <Route
          path='/viewreports'
          element={
            <AdminRoute>
              <ViewReports />
            </AdminRoute>
          }
        />

        {/* Catch-all: Any typed URL that does not exist redirects safely */}
        <Route path='*' element={<FallbackRoute />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
