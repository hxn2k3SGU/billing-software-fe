import './App.css'
import MenuBar from './components/MenuBar'
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './Page/Dashboard/Dashboard';
import Explore from './Page/Explore/Explore';
import ManageCategory from './Page/ManageCategory/ManageCategory';
import ManageItems from './Page/ManageItems/ManageItems';
import ManageUsers from './Page/ManageUsers/ManageUsers';
import { Toaster } from 'react-hot-toast';
function App() {
  return (
    <>
      <div> 
        <MenuBar />
        <Toaster/>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/manage-category" element={<ManageCategory />} />
          <Route path="/manage-items" element={<ManageItems />} />
          <Route path="/manage-users" element={<ManageUsers />} />
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </div>
    </>
  )
}
export default App
