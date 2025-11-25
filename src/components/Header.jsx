import React from 'react';
import { Menu, Moon } from 'lucide-react';


// Composant 2: Header
const Header = ({ onOpenSidebar }) => (
  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
    <div className="flex items-start sm:items-center gap-4 sm:gap-6">
      <button
        type="button"
        onClick={onOpenSidebar}
        className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-gray-200 text-gray-700"
        aria-label="Ouvrir le menu"
      >
        <Menu size={18} />
      </button>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-500 mt-1">Welcome back, John Doe !</p>
        </div>
        <button className="px-6 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors w-full sm:w-auto">
          Connect wallet
        </button>
      </div>
    </div>
    <div className="flex items-center gap-3 sm:gap-4">
      <label htmlFor="coins_type">
        <select id="coins_type" name="coins_type" className="w-full sm:w-auto p-2 text-gray-600 hover:bg-gray-200 rounded-lg">
          <option value="$" className="text-sm">USD $</option>
          <option value="€" className="text-sm">EUR €</option>
          <option value="£" className="text-sm">GBP £</option>
        </select>
      </label>
      <button className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg">
        <Moon size={20} />
      </button>
    </div>
  </div>
);
export default Header;