import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockApi } from '../services/mockApi';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userId = sessionStorage.getItem('userId') || 'guest';
        const data = await mockApi.getOrders(userId);
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
        setOrders([]);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div>
      <div className="bg-purple-200 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Pet Care Hub</h1>
        <div className="flex gap-4">
          <Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/cart">Cart</Link><Link to="/orders">Orders</Link><Link to="/login">Login</Link>
        </div>
      </div>
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">Your Orders</h2>
        {orders.map(order => (
          <div key={order.id} className="bg-white p-4 mb-4 flex justify-between">
            <div>
              <h3 className="font-bold">Order #{order.id}</h3>
              <p>Date: {new Date(order.date).toLocaleDateString()}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-purple-200">₹{order.total}</p>
              <p className="text-green-600">Delivered</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;