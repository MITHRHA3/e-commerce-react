import axios from "axios";
import { useState } from 'react';

const Admin = () => {
  const [product, setProduct] = useState({ name: '', price: '', image: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await axios.post('http://localhost:3001/products', product);
    if (response.status === 200 || response.status === 201) {
      alert('Product added successfully!');
      setProduct({ name: '', price: '', image: '' });
    }
  };

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Admin Panel</h1>
        <button onClick={() => {sessionStorage.clear(); location.href = '/';}} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
      </div>
      <form onSubmit={handleSubmit} className="max-w-md">
        <input type="text" placeholder="Product Name" value={product.name} onChange={(e) => setProduct({...product, name: e.target.value})} className="w-full p-2 border mb-3" required />
        <input type="number" placeholder="Price" value={product.price} onChange={(e) => setProduct({...product, price: e.target.value})} className="w-full p-2 border mb-3" required />
        <input type="text" placeholder="Image name (e.g., royalcanin)" value={product.image} onChange={(e) => setProduct({...product, image: e.target.value})} className="w-full p-2 border mb-3" required />
        <button type="submit" className="w-full bg-green-500 text-white py-2 rounded">Add Product</button>
      </form>
    </div>
  );
};

export default Admin;
