import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Vehicles } from './pages/Vehicles';
import { 
  Drivers, 
  Trips, 
  Maintenance, 
  FuelExpenses, 
  Reports, 
  Settings 
} from './pages/Placeholders';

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
      { path: 'vehicles', element: <Vehicles /> },
      { path: 'drivers', element: <Drivers /> },
      { path: 'trips', element: <Trips /> },
      { path: 'maintenance', element: <Maintenance /> },
      { path: 'fuel', element: <FuelExpenses /> },
      { path: 'expenses', element: <FuelExpenses /> },
      { path: 'reports', element: <Reports /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
]);