import React, { useState, useEffect } from 'react';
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

const Home = () => {
  const [topProducts, setTopProducts] = useState([]);
  
  const imageMap = {
    royalcanin, whiskas, pedigree, meowmix, milkbone, dogchewtoy, catthread, freshpet, justfordogs, zippy
  };
  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await mockApi.getProducts();
        setTopProducts(data.slice(0, 3));
      } catch (error) {
        console.error('Error fetching products:', error);
        setTopProducts([]);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-purple-200 text-white p-4">
        <nav className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Pet Care Hub</h1>
          <div className="flex gap-4">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/login">Login</Link>
          </div>
        </nav>
      </header>

      <section className="bg-purple-200 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Welcome to Pet Care Hub</h2>
        <p className="text-xl">Your one-stop shop for all pet needs</p>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Top Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topProducts.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-md p-6 text-center">
                <img src={imageMap[product.image] || imageMap.royalcanin} alt={product.name} className="w-32 h-32 mx-auto mb-4 object-contain" />
                <h4 className="text-xl font-semibold mb-2">{product.name}</h4>
                <p className="text-2xl font-bold text-purple-200">₹{product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-8 text-center">
        <p>&copy; 2025 Pet Care Hub. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;