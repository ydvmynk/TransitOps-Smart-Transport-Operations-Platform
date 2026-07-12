import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Vehicles } from './pages/Vehicles';
import { Drivers } from './pages/Drivers';
import { Trips } from './pages/Trips';
import { Maintenance } from './pages/Maintenance';
import { FuelExpenses } from './pages/FuelExpenses';
import { Reports } from './pages/Reports';
import { Notifications } from './pages/Notifications';
import { Settings } from './pages/Settings';
import { Monitoring } from './pages/Monitoring';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/app',
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'monitoring', element: <Monitoring /> },
      { path: 'vehicles', element: <Vehicles /> },
      { path: 'drivers', element: <Drivers /> },
      { path: 'trips', element: <Trips /> },
      { path: 'maintenance', element: <Maintenance /> },
      { path: 'fuel', element: <FuelExpenses /> },
      { path: 'expenses', element: <FuelExpenses /> },
      { path: 'reports', element: <Reports /> },
      { path: 'notifications', element: <Notifications /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
]);