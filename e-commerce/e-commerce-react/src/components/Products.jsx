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

const Products = () => {
  const [products, setProducts] = useState([]);
  
  const imageMap = {
    royalcanin, whiskas, pedigree, meowmix, milkbone, dogchewtoy, catthread, freshpet, justfordogs, zippy
  };
  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await mockApi.getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts([]);
      }
    };
    fetchProducts();
  }, []);
  
  const addToCart = async (productId) => {
    try {
      const userId = sessionStorage.getItem('userId') || 'guest';
      await mockApi.addToCart(productId, 1, userId);
      alert('Product added to cart!');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <div>
    <div className="bg-purple-200 text-white p-4 flex justify-between">
  <h1 className="text-xl font-bold">Pet Care Hub</h1>
  <div className="flex gap-4">
  <Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/cart">Cart</Link><Link to="/orders">Orders</Link><Link to="/login">Login</Link>
        </div>
      </div>
 <div className="p-4">
        <h2 className="text-xl font-bold mb-4">All Products</h2>
  <div className="grid grid-cols-4 gap-4">
    {products.map(p => (
     <div key={p.id} className="bg-white p-4">
          <img src={imageMap[p.image] || imageMap.royalcanin} className="w-full h-32 object-contain mb-2" />
        <h3 className="font-bold">{p.name}</h3>
     <p className="text-purple-200 mb-2">₹{p.price}</p>
   <button onClick={() => addToCart(p.id)} className="w-full bg-purple-200 text-white py-1 rounded">Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;