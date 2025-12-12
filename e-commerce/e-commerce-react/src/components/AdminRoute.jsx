import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn');
  const role = sessionStorage.getItem('role');
  
  return (isLoggedIn === 'true' && role === 'admin') ? children : <Navigate to="/" />;
};

export default AdminRoute;