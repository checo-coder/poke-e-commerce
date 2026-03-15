import { Navigate, Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const ProtectedRoute = () => {
  const token = localStorage.getItem('token'); // O tu lógica de JWT

  // Si no hay token, lo mandamos al login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Si hay token, renderizamos los componentes hijos (Outlet)
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default ProtectedRoute;
