import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Landing from './pages/LandingPage';
import LoginStaff from './components/LoginStaff';
import LoginClient from './components/LoginClient';
import StaffDashboard from './components/StaffDashboard';
import ClientDashboard from './components/ClientDashboard';
import RegisterStaff from './components/RegisterStaff';
import RegisterClient from './components/RegisterClient';
import NotFound from './pages/NotFound';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import Support from './pages/Support.jsx';
import CompaniesPage from './pages/CompaniesPage.jsx';
import CompanyIDPage from './pages/CompanyIDPage.jsx';
import StaffBoard from "./components/staffonlyDashboard.jsx";
import Adminlogin from "./components/Adminlogin.jsx";
import AdminForgotPassword from './components/AdminForgotPassword'; 
import ProfilePages from './pages/ProfilePages.jsx';
import AdminTrackingPage from './pages/AdminTrackingPage.jsx';



const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Landing /> },
      { path: 'login-staff', element: <LoginStaff /> },
      { path: 'login-client', element: <LoginClient /> },
      { path: 'staff-dashboard', element: <StaffDashboard /> },
      { path: 'client-dashboard', element: <ClientDashboard /> },
      { path: 'register-client', element: <RegisterClient /> },
      { path: 'register-staff', element: <RegisterStaff /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'support', element: <Support /> },
      { path: '*', element: <NotFound /> },
      { path: 'staff-board', element: <StaffBoard tableName="call_log_data" /> },
      { path: 'companies', element: <CompaniesPage /> },
      { path: 'company-ids', element: <CompanyIDPage /> },
      { path: 'admin-tracking', element: <AdminTrackingPage /> },

      { path: 'profiles', element: <ProfilePages /> },
      { path: 'admin-login', element: <Adminlogin /> },
      { path: 'admin-forgot-password', element: <AdminForgotPassword /> }, 
      
    ],
  },
]);

export default router;
