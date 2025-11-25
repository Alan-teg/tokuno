import React from 'react';
import { X } from 'lucide-react';

const CryptoDetailModal = ({ crypto, onClose }) => {
  if (!crypto) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-gray-900 text-white w-96 max-h-screen overflow-auto rounded-2xl shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center">
                <img src={crypto.icon} alt={crypto.name} className="w-8 h-8" />
              </div>
              <span className="font-semibold">{crypto.name} ({crypto.symbol})</span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X size={24} />
            </button>
          </div>

          <div className="mb-6">
            <svg viewBox="0 0 300 150" className="w-full">
              <polyline
                points="0,100 30,95 60,110 90,85 120,90 150,70 180,75 210,60 240,65 270,45 300,40"
                fill="none"
                stroke={crypto.trend === 'up' ? "#10b981" : "#ef4444"}
                strokeWidth="2"
              />
              <text x="280" y="35" fill={crypto.trend === 'up' ? "#10b981" : "#ef4444"} fontSize="12">${crypto.price.toLocaleString()}</text>
            </svg>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-center space-x-2 text-orange-400">
              <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
              <span>{crypto.name} ({crypto.symbol}/USD)</span>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 space-y-3">
              <h5 className="font-semibold mb-3">Crypto Market Rank</h5>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Market cap</span>
                  <span className="text-white">{crypto.marketCap}</span>
                </div>
                <div className="flex justify-between">
                  <span>Circulating supply</span>
                  <span className="text-white">N/A</span>
                </div>
                <div className="flex justify-between">
                  <span>24 hour high</span>
                  <span className="text-white">${(crypto.price * 1.02).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>24 hour low</span>
                  <span className="text-white">${(crypto.price * 0.98).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>24h Volume</span>
                  <span className="text-white">{crypto.volume24h}</span>
                </div>
                <div className="flex justify-between">
                  <span>24h Change</span>
                  <span className={`text-white ${crypto.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {crypto.change.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <h5 className="font-semibold mb-3">Description</h5>
              <p className="text-gray-300 text-xs leading-relaxed">
                {crypto.description ||
                 "Aucune description disponible pour cette cryptomonnaie. Consultez le site officiel pour plus d'informations."}
              </p>
              <button className="text-blue-400 text-xs mt-3 hover:text-blue-300">Add to favo</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CryptoDetailModal;
