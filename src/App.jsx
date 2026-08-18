import './App.css';
import Home from './pages/Home';
import ViewIssueDetail from './pages/ViewIssueDetail';
import ViewAllIssues from './pages/ViewAllIssue';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/issues' element={<ViewAllIssues/>}/>
      <Route path='/issue/:id' element={<ViewIssueDetail/>}/></Routes>
      </BrowserRouter>
  );
}
export default App;