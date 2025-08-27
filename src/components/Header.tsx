import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  cartItems: CartItem[];
  onCartClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartItems, onCartClick }) => {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-gradient-to-r from-green-600 to-green-700 text-white py-4 px-6 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span className="text-green-600 font-bold text-xl">P</span>
          </div>
          <h1 className="text-2xl font-bold">Productores Mx</h1>
        </div>
        
        <button
          onClick={onCartClick}
          className="relative bg-white/10 hover:bg-white/20 transition-all duration-300 rounded-full p-3 flex items-center space-x-2"
        >
          <ShoppingCart size={24} />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold animate-pulse">
              {totalItems}
            </span>
          )}
          <span className="hidden md:inline">Mi Carrito</span>
        </button>
      </div>
    </header>
  );
};