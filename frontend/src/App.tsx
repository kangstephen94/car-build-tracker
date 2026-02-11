import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { Navbar } from '@/components/Navbar';
import { Login } from '@/pages/Login';
import { Register } from '@/pages/Register';
import { Garage } from '@/pages/Garage';
import { VehicleDetail } from '@/pages/VehicleDetail';
import { Costs } from '@/pages/Costs';
import { Archive } from '@/pages/Archive';
import { BuildDetail } from '@/pages/BuildDetail';
import { MyBuilds } from '@/pages/MyBuilds';
import { CreateBuild } from '@/pages/CreateBuild';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <>{children}</> : <Navigate to="/login" />;
}

function AppRoutes() {
  const { isLoggedIn } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={isLoggedIn ? <Navigate to="/garage" /> : <Login />} />
      <Route path="/register" element={isLoggedIn ? <Navigate to="/garage" /> : <Register />} />
      <Route
        path="/garage"
        element={
          <ProtectedRoute>
            <Garage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vehicles/:id"
        element={
          <ProtectedRoute>
            <VehicleDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/costs"
        element={
          <ProtectedRoute>
            <Costs />
          </ProtectedRoute>
        }
      />
      <Route path="/archive" element={<Archive />} />
      <Route path="/archive/:slug" element={<BuildDetail />} />
      <Route
        path="/builds"
        element={
          <ProtectedRoute>
            <MyBuilds />
          </ProtectedRoute>
        }
      />
      <Route
        path="/builds/new"
        element={
          <ProtectedRoute>
            <CreateBuild />
          </ProtectedRoute>
        }
      />
      <Route
        path="/builds/:id/edit"
        element={
          <ProtectedRoute>
            <CreateBuild />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to={isLoggedIn ? '/garage' : '/login'} />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
