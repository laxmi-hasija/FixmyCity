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
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
            <Route path='/issues' element={<ViewAllIssues/>}/>

      <Route path='/issue/:id' element={<ViewIssueDetail/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signUp' element={<SignUp/>}/>
      <Route path='/userDashboard' element={<UserDashboard/>}/>
      <Route path='/adminDashboard' element={<AdminDashboard/>}/>
      <Route path='/login/forgotpassword' element={<ForgotPassword/>}/>
      <Route path='/reportissue' element={<ReportIssue/>}/>
      <Route path = '/profile' element={<Profile/>}/>
    </Routes>
      </BrowserRouter>
  );
}
export default App;