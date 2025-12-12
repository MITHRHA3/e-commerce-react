import { useState, useEffect } from 'react';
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
      const response = await fetch('http://localhost:3001/products');
      const data = await response.json();
      setProducts(data);
    };
    fetchProducts();
  }, []);
  
  const addToCart = async (productId) => {
    const response = await fetch('http://localhost:3001/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity: 1 })
    });
    
    if (response.ok) {
      alert('Product added to cart!');
    } else {
      const error = await response.json();
      alert('Error: ' + (error.error || 'Failed to add to cart'));
    }
  };

  return (
    <div>
    <div className="bg-purple-200 text-white p-4 flex justify-between">
  <h1 className="text-xl font-bold">Pet Care Hub</h1>
  <div className="flex gap-4">
  <a href="/">Home</a><a href="/products">Products</a><a href="/cart">Cart</a><a href="/orders">Orders</a><a href="/login">Login</a>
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