import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Home from "./Home";
import UserDashboard from './components/UserDashboard';
import FacultyDetailsPage from './components/FacultyDetails';
import FacultyDashboard from './components/FacultyDashboard';
import AdminDashboard from './components/AdminDashboard';
import AddFacultyPage from './components/AddFacultyPage';
import FacultyLayout from './components/layout/FacultyLayout';
import DeviceList from './components/DeviceList';
import DeviceFormPage from './components/DeviceFormPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Base layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<LoginForm />} />
          <Route path="register" element={<RegisterForm />} />
          <Route path="admin/dashboard" element={<AdminDashboard />} />
          <Route path="admin/add-faculty" element={<AddFacultyPage />} />
          <Route path="/devices" element={<DeviceList />} />
          <Route path="/devices/addDevice" element={<DeviceFormPage />} />
          <Route path="/devices/editDevice/:deviceid" element={<DeviceFormPage />} />
          <Route path="/admin/add-faculty" element={<AddFacultyPage />} />
          <Route path="/user/dashboard" element={<UserDashboard />} />

          {/* Faculty Layout with nested routes */}
          <Route path="faculty" element={<FacultyLayout />}>
            <Route path="dashboard" element={<FacultyDashboard />} />
            <Route path="faculty-details" element={<FacultyDetailsPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
