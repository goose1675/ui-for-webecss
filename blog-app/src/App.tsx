import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BlogDashboard from './BlogDashboard';  
import EmptyPage from './EmptyPage';
import AboutPage from './AboutPage';      

import UserListPage from './UserListPage';


function App() {
  return (
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<BlogDashboard />  }/>
            <Route path="/users" element={<UserListPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/empty" element={<EmptyPage />} />
        </Routes>
      </BrowserRouter>
    );  
};     
  
export default App;  
