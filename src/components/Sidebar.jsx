import React from 'react';
import logo from '../assets/Logo.svg';
import { BarChart2, FileText, Activity, Wallet, Bell, DollarSign, HelpCircle, Settings } from 'lucide-react';

const Sidebar = ({ activePage, setActivePage }) => (
  <div className="w-64 bg-white h-screen border-r border-gray-200 flex flex-col overflow-y-auto">
    <div className="p-4 sm:p-6 border-b border-gray-200">
      <div className="flex items-center space-x-2">
        <div>
          <img src={logo}
           alt="logo"
           className=""
          />
        </div>
      </div>
    </div>

    <nav className="flex-1 p-4 sm:p-6 space-y-2">
      <button
        onClick={() => setActivePage('dashboard')}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
          activePage === 'dashboard' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <BarChart2 size={20} />
        <span className="font-medium">Dashboard</span>
      </button>
      
      <button
        onClick={() => setActivePage('news')}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
          activePage === 'news' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <FileText size={20} />
        <span className="font-medium">News</span>
      </button>

      <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100">
        <Activity size={20} />
        <span className="font-medium">Activities</span>
      </button>

      <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100">
        <Wallet size={20} />
        <span className="font-medium">Cards</span>
      </button>

      <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100">
        <FileText size={20} />
        <span className="font-medium">Reports</span>
      </button>

      <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100">
        <Bell size={20} />
        <span className="font-medium">Notifications</span>
      </button>

      <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100">
        <DollarSign size={20} />
        <span className="font-medium">Billing</span>
      </button>

      <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100">
        <FileText size={20} />
        <span className="font-medium">Invoices</span>
      </button>

      <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100">
        <HelpCircle size={20} />
        <span className="font-medium">Help center</span>
      </button>

      <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100">
        <Settings size={20} />
        <span className="font-medium">Settings</span>
      </button>
    </nav>

    <div className="p-4 border-t border-gray-200">
      <div className="flex items-center space-x-3 px-2">
        <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900">John Doe</p>
          <p className="text-xs text-gray-500">johndoe@gmail.co...</p>
        </div>
      </div>
    </div>
  </div>
);
export default Sidebar;