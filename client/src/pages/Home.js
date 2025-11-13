import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Heart, Sparkles, ArrowRight } from 'lucide-react';
import { api } from '../utils/api';

const Home = () => {
  const [featuredFoods, setFeaturedFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedFoods();
  }, []);

  const loadFeaturedFoods = async () => {
    try {
      const response = await api.getFeaturedFoods();
      setFeaturedFoods(response.data);
    } catch (error) {
      console.error('Failed to load featured foods:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-ayurvedic-light to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-ayurvedic-dark mb-6 leading-tight">
              Discover Ancient Foods for<br />Modern Health
            </h1>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Personalized Ayurvedic nutrition powered by AI. Balance your doshas, heal naturally, and embrace wellness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="px-8 py-4 bg-ayurvedic-primary text-white rounded-lg hover:bg-ayurvedic-dark transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
              >
                <span className="font-semibold">Get Started</span>
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/remedies"
                className="px-8 py-4 bg-white text-ayurvedic-primary border-2 border-ayurvedic-primary rounded-lg hover:bg-ayurvedic-light transition-all flex items-center justify-center space-x-2"
              >
                <span className="font-semibold">Explore Remedies</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 opacity-10">
          <Leaf size={100} className="text-ayurvedic-accent" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-10">
          <Leaf size={80} className="text-ayurvedic-primary" />
        </div>
      </section>

      {/* Featured Foods Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-ayurvedic-dark mb-4">
              Featured Ancient Remedies
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore time-tested Ayurvedic foods and remedies for holistic wellness
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-ayurvedic-primary border-t-transparent"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredFoods.map((food, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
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
                    <h3 className="text-xl font-display font-semibold text-ayurvedic-dark mb-2">
                      {food.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">{food.category}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {food.benefits.slice(0, 3).map((benefit, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-ayurvedic-light text-ayurvedic-dark text-xs rounded-full"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/remedies"
                      className="text-ayurvedic-primary hover:text-ayurvedic-dark font-semibold flex items-center space-x-1 text-sm"
                    >
                      <span>Learn More</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Remedy of the Day */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ayurvedic-light">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="flex items-center space-x-3 mb-6">
            <Sparkles className="text-ayurvedic-accent" size={32} />
            <h2 className="text-3xl font-display font-bold text-ayurvedic-dark">
              Remedy of the Day
            </h2>
          </div>
          <h3 className="text-2xl font-semibold text-ayurvedic-primary mb-4">
            Turmeric Golden Milk
          </h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            A powerful anti-inflammatory beverage that boosts immunity and aids digestion.
            Perfect for evening relaxation and reducing inflammation in the body.
          </p>
          <div className="bg-ayurvedic-light p-6 rounded-lg">
            <h4 className="font-semibold text-ayurvedic-dark mb-3">Quick Recipe:</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Heat 1 cup of milk (dairy or plant-based)</li>
              <li>Add 1 tsp turmeric powder and a pinch of black pepper</li>
              <li>Stir well and simmer for 5 minutes</li>
              <li>Add honey to taste before serving</li>
            </ol>
          </div>
        </div>
      </section>

      {/* About Ayurveda Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-ayurvedic-dark mb-6">
                What is Ayurveda?
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Ayurveda is a 5,000-year-old system of natural healing rooted in the Vedic culture of India.
                The word "Ayurveda" means "science of life" and emphasizes preventive healthcare and holistic wellness.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                At its core, Ayurveda teaches that health is a balance between body, mind, and spirit.
                Through personalized nutrition, herbal remedies, and lifestyle practices, we can achieve optimal wellness.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-ayurvedic-primary text-white rounded-lg hover:bg-ayurvedic-dark transition-colors"
              >
                <span>Start Your Journey</span>
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-ayurvedic-accent to-ayurvedic-primary p-6 rounded-xl text-white">
                <Heart size={40} className="mb-4" />
                <h3 className="font-display font-semibold text-xl mb-2">Holistic</h3>
                <p className="text-sm">Mind, body, and spirit in harmony</p>
              </div>
              <div className="bg-gradient-to-br from-ayurvedic-primary to-ayurvedic-dark p-6 rounded-xl text-white">
                <Leaf size={40} className="mb-4" />
                <h3 className="font-display font-semibold text-xl mb-2">Natural</h3>
                <p className="text-sm">Plant-based remedies and foods</p>
              </div>
              <div className="bg-gradient-to-br from-ayurvedic-secondary to-ayurvedic-accent p-6 rounded-xl text-white">
                <Sparkles size={40} className="mb-4" />
                <h3 className="font-display font-semibold text-xl mb-2">Ancient</h3>
                <p className="text-sm">5,000 years of wisdom</p>
              </div>
              <div className="bg-gradient-to-br from-ayurvedic-dark to-ayurvedic-primary p-6 rounded-xl text-white">
                <Heart size={40} className="mb-4" />
                <h3 className="font-display font-semibold text-xl mb-2">Personal</h3>
                <p className="text-sm">Tailored to your unique constitution</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
