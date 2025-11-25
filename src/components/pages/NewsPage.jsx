import React, { useState, useEffect } from 'react';
import { Menu, Moon } from 'lucide-react';

const NewsPage = ({ onOpenSidebar }) => {
  const [newsData, setNewsData] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNewsData = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=apple&from=2025-11-12&to=2025-11-12&sortBy=popularity&apiKey=c30bfaa32ff94bd3978f255fe3c11ec6`
      );
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      const data = await response.json();
      console.log(data);
      const formatted = data.articles.map((article, index) => ({
        id: index,
        title: article.title,
        source: article.source.name,
        description: article.description || "Aucune description disponible.",
        url: article.url,
        image: article.urlToImage || "https://via.placeholder.com/400x300",
        publishedAt: new Date(article.publishedAt).toLocaleString("fr-FR"),
      }));
      setNewsData(formatted);
      setError(null);
    } catch (error) {
      console.error("Erreur lors du chargement des news :", error);
      setError("Impossible de charger les news. Vérifie ta connexion ou réessaye plus tard.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNewsData();
  }, []);

  const visibleNews = showAll ? newsData : newsData.slice(0, 8);
  const handleToggleView = () => setShowAll((prev) => !prev);

  return (
    <div className="flex-1 bg-gray-50 overflow-auto">
      <div className="px-4 sm:px-8 py-6">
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
                <h2 className="text-3xl font-bold text-gray-900">News</h2>
                <p className="text-gray-500 mt-1">Welcome back, John</p>
              </div>
              <button className="px-6 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors w-full sm:w-auto">
                Connect wallet
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <label htmlFor="coins_type">
              <select
                id="coins_type"
                name="coins_type"
                className="w-full sm:w-auto p-2 text-gray-600 hover:bg-gray-200 rounded-lg"
              >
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
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Latest crypto news</h3>
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Chargement des news...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500">{error}</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {visibleNews.map((news) => (
                  <div
                    key={news.id}
                    className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => window.open(news.url, '_blank')}
                  >
                    <div className="h-40 w-full overflow-hidden">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/400x300";
                        }}
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">
                            {news.source.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-900">{news.source}</p>
                          <p className="text-xs text-gray-500">{news.publishedAt}</p>
                        </div>
                      </div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3 line-clamp-2">
                        {news.title}
                      </h4>
                      <p className="text-xs text-gray-500 mb-4 line-clamp-3">
                        {news.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {newsData.length > 8 && (
                <div className="text-center mt-8">
                  <button
                    onClick={handleToggleView}
                    className="px-6 py-3 border-2 border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    {showAll ? "Voir moins" : "Voir plus"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
