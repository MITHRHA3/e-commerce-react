import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn');
  const role = sessionStorage.getItem('role');
  const currentPath = window.location.pathname;
  
  if (currentPath === '/admin') {
    return (isLoggedIn === 'true' && role === 'admin') ? children : <Navigate to="/" />;
  }
  
  return isLoggedIn === 'true' ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;