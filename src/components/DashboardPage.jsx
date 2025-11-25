import React, { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Star, Search } from 'lucide-react';
import Header from "./Header";

const DashboardPage = ({ setSelectedCrypto, onOpenSidebar }) => {
  const [trendingData, setTrendingData] = useState([]);
  const [marketData, setMarketData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Récupération des données du marché
  const fetchMarketData = async () => {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false`
      );
      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
      const data = await response.json();
      const formattedData = data.map((coin) => ({
        rank: coin.market_cap_rank,
        name: coin.name,
        symbol: coin.symbol.toUpperCase(),
        price: coin.current_price,
        change: coin.price_change_percentage_24h,
        volume24h: `$${coin.total_volume.toLocaleString()}`,
        marketCap: `$${coin.market_cap.toLocaleString()}`,
        trend: coin.price_change_percentage_24h >= 0 ? 'up' : 'down',
        icon: coin.image,
      }));
      setMarketData(formattedData);
    } catch (error) {
      console.error("Erreur lors du chargement des données du marché :", error);
      setError("Impossible de charger les données du marché.");
    }
  };

  // Récupération des données tendances
  const fetchTrendingData = async () => {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/search/trending`
      );
      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
      const data = await response.json();
      const formattedTrending = data.coins.slice(0, 4).map((coin) => ({
        name: coin.item.name,
        symbol: coin.item.symbol.toUpperCase(),
        amount: `1.00 ${coin.item.symbol}`,
        usd: `$${(coin.item.price_btc * 50000).toFixed(2)} USD`,
        change: `${coin.item.data.price_change_percentage_24h.usd.toFixed(2)}%`,
        icon: coin.item.small,
      }));
      setTrendingData(formattedTrending);
    } catch (error) {
      console.error("Erreur lors du chargement des tendances :", error);
      setError("Impossible de charger les tendances.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMarketData();
    fetchTrendingData();
  }, []);

  // Filtrer les données en fonction de la recherche
  const filteredMarketData = marketData.filter((coin) =>
    coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white w-full">
      <header className="py-3 px-4 sm:px-8 top-0 z-50 bg-white shadow-sm">
        <Header onOpenSidebar={onOpenSidebar} />
      </header>
      <main className="px-4 sm:px-6 py-6 space-y-8">
        <div className="flex flex-col lg:flex-row justify-between gap-6">
          {/* BALANCE CARD */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <p className="text-gray-900 font-semibold text-sm mb-1">Balance</p>
            <h3 className="text-3xl font-bold text-gray-900">$63,755,280</h3>
            <p className="text-green-500 text-sm mt-1">
              +2.3% <span className="text-gray-400">vs last month</span>
            </p>
            <div className="flex space-x-3 mt-6">
              <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                <TrendingUp size={16} className="text-blue-500" />
                <span className="text-sm font-medium">Deposit</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                <TrendingDown size={16} className="text-gray-600" />
                <span className="text-sm font-medium">Withdraw</span>
              </button>
            </div>
          </div>
          {/* TRENDING */}
          <div className="bg-white p-6 lg:flex-1 shadow-sm">
            <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
              <h4 className="font-semibold text-gray-900">Trending</h4>
              <button className="text-sm text-blue-500 hover:text-blue-600">
                View more →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {isLoading ? (
                <div className="col-span-full text-center py-4">
                  <p className="text-gray-500">Chargement des tendances...</p>
                </div>
              ) : (
                trendingData.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex-[4] bg-white border rounded-xl p-3 hover:bg-gray-300 transition cursor-pointer"
                  >
                    <div className="flex items-center space-x-2 mb-1">
                      <img src={item.icon} alt={item.name} className="w-6 h-6" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.symbol}</p>
                      </div>
                      <span
                        className={`ml-auto text-xs ${
                          item.change.startsWith('-') ? 'text-red-500' : 'text-green-500'
                        }`}
                      >
                        {item.change}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{item.amount}</p>
                    <p className="text-xs text-gray-500">{item.usd}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
        {/* SEARCH BAR + FILTER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search crypto..."
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-full md:w-80 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <select className="w-full md:w-auto px-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500">
            <option>Categories</option>
          </select>
        </div>
        {/* ====== MARKET TABLE ====== */}
        <div className="bg-white border rounded-2xl shadow-sm line-clamp-auto">
          <div className="p-4 sm:p-6 border-b rounded-lg border-gray-200">
            <div className="flex justify-between items-center">
              <h4 className="font-semibold text-gray-900">Market</h4>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">#</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Coins</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">24h</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">24h Volume</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Market Cap</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Last 7 Days</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {isLoading ? (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      <p className="text-gray-500">Chargement des données...</p>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      <p className="text-red-500">{error}</p>
                    </td>
                  </tr>
                ) : (
                  filteredMarketData.map((item, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => setSelectedCrypto(item)}
                    >
                      <td className="px-6 py-4">
                        <Star size={16} className="text-gray-400 hover:text-yellow-400 cursor-pointer" />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center">
                            <img src={item.icon} alt={item.name} className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{item.name}</p>
                            <p className="text-xs text-gray-500">{item.symbol}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900">${item.price.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`font-medium ${item.change < 0 ? 'text-red-500' : 'text-green-500'}`}>
                          {item.change.toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{item.volume24h}</td>
                      <td className="px-6 py-4 text-gray-600">{item.marketCap}</td>
                      <td className="px-6 py-4">
                        <div className="w-24 h-12">
                          {item.trend === 'up' ? (
                            <svg viewBox="0 0 100 50" className="w-full h-full">
                              <polyline
                                points="0,45 20,35 40,40 60,25 80,30 100,15"
                                fill="none"
                                stroke="#10b981"
                                strokeWidth="2"
                              />
                            </svg>
                          ) : (
                            <svg viewBox="0 0 100 50" className="w-full h-full">
                              <polyline
                                points="0,15 20,25 40,20 60,35 80,30 100,45"
                                fill="none"
                                stroke="#ef4444"
                                strokeWidth="2"
                              />
                            </svg>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
