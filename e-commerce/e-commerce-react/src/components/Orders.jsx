import { useState, useEffect } from 'react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  
  useEffect(() => {
    const fetchOrders = async () => {
      const response = await fetch('http://localhost:3001/orders');
      const data = await response.json();
      setOrders(data);
    };
    fetchOrders();
  }, []);

  return (
    <div>
      <div className="bg-purple-200 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Pet Care Hub</h1>
        <div className="flex gap-4">
          <a href="/">Home</a><a href="/products">Products</a><a href="/cart">Cart</a><a href="/orders">Orders</a><a href="/login">Login</a>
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
              <p className="text-green-600">{order.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;