import  { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import { PrivateRoute } from './PrivateRouter';
import { PublicRoute } from './PublicRouter';
import Loadable from '../layouts/shared/loadable/Loadable';



/* ****Auth***** */
const Login = Loadable(lazy(() => import('../pages/auth/login/LoginPage')));

/* ****Pages***** */
const Dashboard = Loadable(lazy(() => import('../components/dashboard/dashboard-comp')));


const Settings = Loadable(lazy(() => import('../pages/settings/Settings')));

// Invoices
const InvoiceContainer = Loadable(lazy(() => import('../pages/invoice/InvoiceContainer')));
const InvoiceAll = Loadable(lazy(() => import('../pages/invoice/InvoiceAll')));
const InvoicePending = Loadable(lazy(() => import('../pages/invoice/InvoicePending')));
const InvoicePaid = Loadable(lazy(() => import('../pages/invoice/InvoicePaid')));
const InvoiceOverdue = Loadable(lazy(() => import('../pages/invoice/InvoiceOverdue')));
const InvoiceDetail = Loadable(lazy(() => import('../pages/invoice/InvoiceDetail')));


const Router = [
  {
    path: '/',
    element: <PrivateRoute />,
    children: [
      { path: '/', element: <Navigate to="/dashboard" /> },
      { path: '/dashboard', exact: true, element: <Dashboard /> },
      { path: '/settings', exact: true, element: <Settings /> },
      { 
        path: '/invoices', 
        element: <InvoiceContainer />,
        children: [
          { path: 'all', element: <InvoiceAll /> },
          { path: 'pending', element: <InvoicePending /> },
          { path: 'paid', element: <InvoicePaid /> },
          { path: 'overdue', element: <InvoiceOverdue /> },
          { path: '', element: <Navigate to="all" /> },
        ]
      },
      { path: '/invoices/:id', element: <InvoiceDetail /> },
    ],
  },
  {
    path: '/',
    element: <PublicRoute />,
    children: [
      { path: '/auth/login', element: <Login /> },
    ],
  },
];

export default Router;