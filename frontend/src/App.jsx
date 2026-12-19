import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Menu from './pages/Menu';
import About from './pages/About';

const AdminGuard = lazy(() => import('./components/AdminGuard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));

function App() {
  return (
    <Router>
      <Suspense
        fallback={
          <main className="grid min-h-screen place-items-center bg-espresso p-5 text-xs font-medium uppercase tracking-[0.22em] text-gold-light/85">
            Yuklanmoqda...
          </main>
        }
      >
        <Routes>
          <Route path="/" element={<Layout><Menu /></Layout>} />
          <Route path="/menu" element={<Layout><Menu /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <AdminGuard>
                <AdminDashboard />
              </AdminGuard>
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}
export default App;