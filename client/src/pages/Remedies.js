import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import { Search, Leaf, ExternalLink } from 'lucide-react';

const Remedies = () => {
  const { user } = useAuth();
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [selectedDisease, setSelectedDisease] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedFood, setSelectedFood] = useState(null);

  useEffect(() => {
    loadFoods();
  }, []);

  useEffect(() => {
    filterFoods();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDisease, searchTerm, foods]);

  const loadFoods = async () => {
    try {
      const response = await api.getAllFoods();
      setFoods(response.data);
      setFilteredFoods(response.data);
    } catch (error) {
      console.error('Failed to load foods:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterFoods = () => {
    let filtered = foods;

    if (selectedDisease) {
      filtered = filtered.filter(food =>
        food.diseases.some(d => d.toLowerCase().includes(selectedDisease.toLowerCase()))
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(food =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.benefits.some(b => b.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredFoods(filtered);
  };

  const uniqueDiseases = [...new Set(foods.flatMap(food => food.diseases))].sort();

  return (
    <div className="min-h-screen bg-gradient-to-br from-ayurvedic-light to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-display font-bold text-ayurvedic-dark mb-4">
            Ancient Ayurvedic Remedies
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover time-tested natural foods and remedies for holistic healing
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Remedies
              </label>
              <div className="relative">
                <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none"
                  placeholder="Search by name or benefit..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Health Condition
              </label>
              <select
                value={selectedDisease}
                onChange={(e) => setSelectedDisease(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none appearance-none"
              >
                <option value="">All Conditions</option>
                {uniqueDiseases.map((disease, index) => (
                  <option key={index} value={disease}>{disease}</option>
                ))}
              </select>
            </div>
          </div>

          {user?.diseases && user.diseases.length > 0 && (
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-gray-600 mb-2">Quick filters based on your profile:</p>
              <div className="flex flex-wrap gap-2">
                {user.diseases.map((disease, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedDisease(disease)}
                    className={`px-4 py-2 rounded-full text-sm transition-colors ${
                      selectedDisease === disease
                        ? 'bg-ayurvedic-primary text-white'
                        : 'bg-ayurvedic-light text-ayurvedic-dark hover:bg-ayurvedic-accent hover:text-white'
                    }`}
                  >
                    {disease}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-ayurvedic-primary">{filteredFoods.length}</span> remedies
          </p>
        </div>

        {/* Food Cards */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-ayurvedic-primary border-t-transparent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFoods.map((food, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer"
                onClick={() => setSelectedFood(food)}
              >
                <div className="h-48 bg-gradient-to-br from-ayurvedic-accent to-ayurvedic-primary flex items-center justify-center">
                  <img
                    src={food.imageUrl}
                    alt={food.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%239CAF88" width="200" height="200"/%3E%3C/svg%3E';
                    }}
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-display font-semibold text-ayurvedic-dark">
                      {food.name}
                    </h3>
                    <Leaf size={20} className="text-ayurvedic-accent flex-shrink-0 ml-2" />
                  </div>

                  <p className="text-sm text-ayurvedic-primary font-medium mb-3">{food.category}</p>

                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-700 mb-2">Benefits:</p>
                    <div className="flex flex-wrap gap-2">
                      {food.benefits.slice(0, 3).map((benefit, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-ayurvedic-light text-ayurvedic-dark text-xs rounded-full"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-gray-700 mb-2">Good for:</p>
                    <div className="flex flex-wrap gap-2">
                      {food.diseases.slice(0, 3).map((disease, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-red-50 text-red-700 text-xs rounded-full"
                        >
                          {disease}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="mt-4 text-ayurvedic-primary hover:text-ayurvedic-dark font-semibold flex items-center space-x-1 text-sm">
                    <span>View Details</span>
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && filteredFoods.length === 0 && (
          <div className="text-center py-12">
            <Leaf size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No remedies found</h3>
            <p className="text-gray-500">Try adjusting your filters or search term</p>
          </div>
        )}

        {/* Detail Modal */}
        {selectedFood && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedFood(null)}
          >
            <div
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-64 bg-gradient-to-br from-ayurvedic-accent to-ayurvedic-primary">
                <img
                  src={selectedFood.imageUrl}
                  alt={selectedFood.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%239CAF88" width="400" height="300"/%3E%3C/svg%3E';
                  }}
                />
              </div>

              <div className="p-8">
                <h2 className="text-3xl font-display font-bold text-ayurvedic-dark mb-2">
                  {selectedFood.name}
                </h2>
                <p className="text-ayurvedic-primary font-medium mb-6">{selectedFood.category}</p>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-ayurvedic-dark mb-2 flex items-center space-x-2">
                      <span>Benefits</span>
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {selectedFood.benefits.map((benefit, i) => (
                        <li key={i}>{benefit}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-ayurvedic-dark mb-2">Ingredients</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedFood.ingredients.map((ingredient, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-ayurvedic-light text-ayurvedic-dark text-sm rounded-full"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-ayurvedic-dark mb-2">Preparation</h3>
                    <p className="text-gray-700 leading-relaxed">{selectedFood.preparation}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-ayurvedic-dark mb-2">Ayurvedic Properties</h3>
                    <div className="bg-ayurvedic-light p-4 rounded-lg space-y-2">
                      <p className="text-sm">
                        <span className="font-medium">Dosha:</span> {selectedFood.ayurvedicProperties.dosha.join(', ')}
                      </p>
                      <p className="text-sm">
                        <span className="font-medium">Rasa (Taste):</span> {selectedFood.ayurvedicProperties.rasa}
                      </p>
                      <p className="text-sm">
                        <span className="font-medium">Virya (Potency):</span> {selectedFood.ayurvedicProperties.virya}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedFood(null)}
                    className="w-full py-3 bg-ayurvedic-primary text-white rounded-lg hover:bg-ayurvedic-dark transition-colors font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Remedies;
