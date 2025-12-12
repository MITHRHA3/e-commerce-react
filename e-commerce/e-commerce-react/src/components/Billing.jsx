import { useState, useEffect } from "react";
import royalcanin from "../assets/royalcanin.png";
import whiskas from "../assets/whiskas.png";
import pedigree from "../assets/pedigree.png";
import meowmix from "../assets/meowmix.png";
import milkbone from "../assets/milkbone.png";
import dogchewtoy from "../assets/dogchewtoy.png";
import catthread from "../assets/catthread.png";
import freshpet from "../assets/fresh pet.png";
import justfordogs from "../assets/justfordogs.png";
import zippy from "../assets/zippy.png";

export default function Billing() {
    const [products, setProducts] = useState([]);
    
    const imageMap = {
        royalcanin, whiskas, pedigree, meowmix, milkbone, dogchewtoy, catthread, freshpet, justfordogs, zippy
    };
    
    useEffect(() => {
        const fetchProducts = async () => {
            const response = await fetch('http://localhost:3001/products');
            const data = await response.json();
            setProducts(data.map(p => ({ ...p, qty: 0, discount: 0 })));
        };
        fetchProducts();
    }, []);
    const shipping = 50;
    const handleQty = async (id, type) => {
        const product = products.find(p => p.id === id);
        const newQty = type === "inc" ? product.qty + 1 : product.qty > 0 ? product.qty - 1 : 0;
        
        setProducts(prev => prev.map(p => p.id === id ? { ...p, qty: newQty } : p));
        
        if (newQty > 0) {
            await fetch('http://localhost:3001/cart', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId: id, quantity: 1 })
            });
        }
    };

    const subtotal = products.reduce(
        (sum, p) => sum + p.price * p.qty - p.discount * p.qty, 0);

    const total = subtotal + shipping;
    return (
        <div className="min-h-screen p-6 bg-gray-100 grid grid-cols-3 gap-6">
            <div className="col-span-2 grid grid-cols-2 gap-4">
                {products.map((p) => (
                    <div
                        key={p.id}
         className="bg-white p-4 rounded-xl shadow flex flex-col items-center"
                    >
     <img src={imageMap[p.image] || imageMap.royalcanin} className="w-32 h-32 mb-3 rounded" />
        <h2 className="font-semibold text-lg">{p.name}</h2>
         <p className="text-gray-700">Price: ₹{p.price}</p>
         <p className="text-green-600">Discount: ₹{p.discount}</p>

                        <div className="flex items-center gap-3 mt-3">
         <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => handleQty(p.id, "dec")}>-</button>

              <p className="text-xl font-bold">{p.qty}</p>

      <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => handleQty(p.id, "inc")}>+</button>
                        </div>
     </div>
                ))}
            </div>

    <div className="bg-white p-6 rounded-xl shadow">
                <h2 className="text-2xl font-bold mb-4">Billing Summary</h2>
        {products.map((p) => p.qty > 0 && (
                    <div
                        key={p.id}
                        className="border-b py-2 text-gray-700">
                        <div className="flex justify-between">
                            <p>{p.name}</p>
                            <p>₹{p.price * p.qty - p.discount * p.qty}</p>
          </div>
                        <p className="text-sm text-gray-500">Quantity: {p.qty}</p>
                    </div>
                )
                )}

                <div className="flex justify-between py-2 text-gray-700">
                    <p>Shipping</p>
                    <p>₹{shipping}</p>
                </div>

                <div className="flex justify-between py-3 font-bold text-xl mt-4 border-t">
                    <p>Total</p>
                    <p>₹{total}</p>
                </div>
            </div>
        </div>
    );
}
