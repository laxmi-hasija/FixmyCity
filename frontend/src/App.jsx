import './App.css';
import Home from './pages/Home';
import ViewIssueDetail from './pages/ViewIssueDetail';
import ViewAllIssues from './pages/ViewAllIssue';
import Login from './pages/Auth/Login';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SignUp from './pages/Auth/SignUp';
import UserDashboard from './pages/UserDashboard';
import ForgotPassword from './components/ForgotPassword';
import ReportIssue from './pages/ReportIssueForm';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import ManageIssues from './pages/Manageissues';
import ManageUsers from './pages/Manageusers';
import ViewReports from './pages/Viewreports';
import { ProtectedRoute, AdminRoute, GuestRoute } from './components/ProtectedRoute';

function App(){
  return(
    <BrowserRouter>
    <Routes>
      {/* Public routes */}
      <Route path='/' element={<Home/>}/>
      <Route path='/issues' element={<ViewAllIssues/>}/>
      <Route path='/issue/:id' element={<ViewIssueDetail/>}/>

      {/* Guest only - redirect to dashboard if already logged in */}
      <Route path='/login' element={<GuestRoute><Login/></GuestRoute>}/>
      <Route path='/signUp' element={<GuestRoute><SignUp/></GuestRoute>}/>
      <Route path='/login/forgotpassword' element={<GuestRoute><ForgotPassword/></GuestRoute>}/>

      {/* User routes - must be logged in */}
      <Route path='/userDashboard' element={<ProtectedRoute><UserDashboard/></ProtectedRoute>}/>
      <Route path='/reportissue' element={<ProtectedRoute><ReportIssue/></ProtectedRoute>}/>
      <Route path='/profile' element={<ProtectedRoute><Profile/></ProtectedRoute>}/>

      {/* Admin routes - must be logged in as admin */}
      <Route path='/adminDashboard' element={<AdminRoute><AdminDashboard/></AdminRoute>}/>
      <Route path='/manageissues' element={<AdminRoute><ManageIssues/></AdminRoute>}/>
      <Route path='/manageusers' element={<AdminRoute><ManageUsers/></AdminRoute>}/>
      <Route path='/viewreports' element={<AdminRoute><ViewReports/></AdminRoute>}/>
    </Routes>
      </BrowserRouter>
  );
}
export default App;