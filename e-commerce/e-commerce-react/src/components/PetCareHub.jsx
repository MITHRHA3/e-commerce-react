import React from "react";
import image1 from "../assets/image1.png";

const PetCareHub = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-200 font-sans text-gray-800">
      <header className="bg-gray-800 text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex gap-4">
          <p>English</p>
          <p>IND</p>
          <p>Call Us</p>
        </div>
      </header>

      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Pet Care Hub</h1>
          <ul className="flex gap-6 text-sm font-medium">
            <li className="cursor-pointer hover:text-gray-600">Home</li>
            <li className="cursor-pointer hover:text-gray-600">Shop</li>
            <li className="cursor-pointer hover:text-gray-600">Categories</li>
            <li className="cursor-pointer hover:text-gray-600">About</li>
            <li classNacd me="cursor-pointer hover:text-gray-600">Contact</li>
          </ul>
          <div className="flex gap-5 text-lg">
            <i className="cursor-pointer">Search</i>
            <i className="cursor-pointer">favorites</i>
            <i className="cursor-pointer">cart</i>
          </div>
        </div>
      </nav>

      <main className="flex-grow flex justify-center items-center py-12">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden max-w-xs">
          <div className="relative px-4 pt-6">
            <div className="absolute left-4 top-4 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full">
              5% OFF
            </div>
            <img
              src={image1}
              alt="Dog food"
              className="mx-auto h-44 w-full object-contain"
            />
          </div>
          <div className="px-4 pb-4 text-left text-[11px]">
            <p className="font-semibold mt-2">Royal Canin Maxi Adult Dry Dog Food</p>
            <p className="mt-1 text-xs text-gray-500">Rs. 2,949.00</p>
            <p className="mt-1 text-yellow-400 text-[10px]">★★★★★</p>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-xs">
          <p>&copy; 2025 Pet Care Hub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default PetCareHub;