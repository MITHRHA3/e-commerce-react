import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockApi } from '../services/mockApi';
import royalcanin from '../assets/royalcanin.png';
import whiskas from '../assets/whiskas.png';
import pedigree from '../assets/pedigree.png';
import meowmix from '../assets/meowmix.png';
import milkbone from '../assets/milkbone.png';
import dogchewtoy from '../assets/dogchewtoy.png';
import catthread from '../assets/catthread.png';
import freshpet from '../assets/fresh pet.png';
import justfordogs from '../assets/justfordogs.png';
import zippy from '../assets/zippy.png';

const Cart = () => {
  const [items, setItems] = useState([]);
  
  const imageMap = {
    royalcanin, whiskas, pedigree, meowmix, milkbone, dogchewtoy, catthread, freshpet, justfordogs, zippy
  };
  
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const userId = sessionStorage.getItem('userId') || 'guest';
        const data = await mockApi.getCart(userId);
        setItems(data);
      } catch (error) {
        console.error('Error fetching cart:', error);
        setItems([]);
      }
    };
    fetchCart();
  }, []);
  
  const handleQty = async (id, type) => {
    const item = items.find(item => item.id === id);
    const newQuantity = type === 'inc' ? item.quantity + 1 : Math.max(0, item.quantity - 1);
    
    try {
      const userId = sessionStorage.getItem('userId') || 'guest';
      const updatedCart = await mockApi.updateCartItem(id, newQuantity, userId);
      setItems(updatedCart);
    } catch (error) {
      console.error('Error updating cart:', error);
    }
  };
  
  const handleCheckout = async () => {
    if (items.length === 0) {
      alert('Cart is empty!');
      return;
    }
    
    try {
      const userId = sessionStorage.getItem('userId') || 'guest';
      await mockApi.createOrder(userId);
      alert('Order placed successfully!');
      setItems([]);
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <div className="bg-purple-200 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Pet Care Hub</h1>
        <div className="flex gap-4">
          <Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/cart">Cart</Link><Link to="/orders">Orders</Link><Link to="/login">Login</Link>
        </div>
      </div>
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>
        {items.map(item => (
          <div key={item.id} className="bg-white p-4 mb-4 flex items-center">
            <img src={imageMap[item.image] || imageMap.royalcanin} className="w-16 h-16 mr-4" />
            <div className="flex-1">
              <h3 className="font-bold">{item.name}</h3>
              <div className="flex items-center gap-2 mt-2">
                <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => handleQty(item.id, 'dec')}>-</button>
                <span className="font-bold">{item.quantity}</span>
                <button className="bg-green-500 text-white px-2 py-1 rounded" onClick={() => handleQty(item.id, 'inc')}>+</button>
              </div>
            </div>
            <p className="font-bold text-purple-200">₹{item.price * item.quantity}</p>
          </div>
        ))}
        <div className="bg-white p-4 flex justify-between items-center">
          <span className="font-bold">Total: ₹{total}</span>
          <button onClick={handleCheckout} className="bg-green-500 text-white px-4 py-2 rounded">Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;