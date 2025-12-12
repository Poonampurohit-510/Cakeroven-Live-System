'use client'; 

import React, { useState, useEffect } from 'react'; // ***FIX 1: ADD useEffect HERE***

// --- FIX 2: Correcting the import path for the data file ---
// Assuming menuData.js is one level up from the 'app' folder (i.e., in 'my-app' folder)
import { menuCategories } from '../menuData'; 


// --- 1. The Item Card Component (Your Sketch A1) ---
const ItemCard = ({ item }) => {
  let displayPrice = '';
  if (typeof item.price === 'number') {
    displayPrice = `₹${item.price}`;
  } else if (item.pieces) {
    displayPrice = `From ₹${item.pieces[0].price}`;
  } else if (item.price && item.price.small) {
    displayPrice = `From ₹${item.price.small}`;
  }

  const handleAddToCart = () => {
    alert(`Item added: ${item.name}`); 
  };

  return (
    <div className="flex items-center p-4 border-b border-gray-100 bg-white hover:bg-brand-light/50 transition duration-150">
      <div className="w-20 h-20 bg-gray-100 flex-shrink-0 mr-4 rounded-md overflow-hidden shadow-sm">
        {/* Placeholder image tag */}
        <img src={item.image || "/placeholder.jpg"} alt={item.name} className="object-cover w-full h-full"/>
      </div>

      <div className="flex-grow">
        <h3 className="text-lg font-sans font-semibold text-gray-800">{item.name}</h3>
      </div>

      <div className="flex flex-col items-end">
        <p className="text-xl font-bold text-brand-dark">{displayPrice}</p>
        <button
          onClick={handleAddToCart}
          className="mt-2 px-3 py-1 bg-brand text-white text-sm font-medium rounded-full shadow-md hover:bg-brand-dark transition"
        >
          Add +
        </button>
      </div>
    </div>
  );
};

// --- 2. The Category Accordion Component (Your Sketch Logic) ---
const CategoryAccordion = ({ category }) => {
  // State to manage the open/close (the dropdown logic)
  const [isOpen, setIsOpen] = useState(true); 

  return (
    <div className="w-full mb-4 rounded-lg shadow-md overflow-hidden bg-white">
      {/* The Header - Clickable for the dropdown */}
      <div 
        className="p-4 flex justify-between items-center cursor-pointer bg-brand-light/70 border-b-4 border-brand/50 hover:bg-brand-light transition"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="text-xl font-display font-bold text-brand-dark">{category.name}</h2>
        <span className="text-2xl font-light text-brand-dark transition-transform duration-300" style={{ transform: `rotate(${isOpen ? '180deg' : '0deg'})` }}>
          ▼
        </span>
      </div>

      {/* The Item List - Toggles Visibility */}
      <div className={`transition-max-height duration-500 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'} overflow-hidden`}>
        {category.items.map(item => (
          <ItemCard key={item.id} item={item} /> 
        ))}
      </div>
    </div>
  );
};

// --- 3. The Main Menu Page Component (The Full App Layout) ---
export default function MenuPage() {
  // FIX 3: Add state to control component mounting (prevents hydration error)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const menuList = menuCategories.filter(cat => cat.items.length > 0);
  const tableId = "T1";  

  // FIX 4: If not mounted, return null (prevents the clash with the server's HTML)
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-light">
        <p className="text-lg font-display text-brand-dark">Loading Premium Menu...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-light pb-20">
      
      {/* Sticky Header: Logo Centered, Cart on Right (Your Sketch) */}
      <header className="sticky top-0 z-10 bg-white border-b shadow-md p-4 flex justify-between items-center">
        <div className="w-1/4"></div>
        <h1 className="text-2xl font-display font-bold text-brand-dark">Cakeroven</h1>
        <div className="w-1/4 text-right">
            {/* The CRITICAL Table ID Display */}
            <span className="text-sm font-bold text-brand mr-2">Table: {tableId}</span> 
            <span className="text-2xl cursor-pointer text-gray-700">🛒</span>
        </div>
      </header>

      {/* Menu Content: The Accordion List */}
      <main className="p-4 max-w-lg mx-auto">
        <h2 className="text-center text-3xl font-display font-bold mb-6 text-gray-700">The Premium Menu</h2>
        
        {menuList.map(category => (
          <CategoryAccordion key={category.id} category={category} />
        ))}
      </main>

      {/* Sticky Footer: The Checkout Button (Your Sketch A1) */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t shadow-2xl max-w-lg mx-auto">
        <button 
          onClick={() => alert(`Simulating order sent from Table ${tableId} to the Admin Dashboard.`)}
          className="w-full py-3 bg-brand text-white text-lg font-bold rounded-full shadow-lg hover:bg-brand-dark transition duration-200"
        >
          View Order & Checkout
        </button>
      </footer>
    </div>
  );
}