import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('role', 'admin');
      sessionStorage.setItem('userId', 'admin');
      navigate('/admin');
    } else if (username === 'user' && password === 'user123') {
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('role', 'user');
      sessionStorage.setItem('userId', 'user');
      navigate('/');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
        <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full p-2 border mb-3" required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border mb-3" required />
        <button type="submit" className="w-full bg-purple-200 text-white py-2 rounded">Login</button>
      </form>
    </div>
  );
};

export default Login;