import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import { Droplet, Flame, Moon, TrendingUp, Plus, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const { user } = useAuth();
  const [healthStats, setHealthStats] = useState({});
  const [healthLogs, setHealthLogs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    weight: '',
    calories: '',
    waterIntake: '',
    sleep: '',
    steps: ''
  });

  useEffect(() => {
    loadHealthData();
  }, []);

  const loadHealthData = async () => {
    try {
      const [statsRes, logsRes] = await Promise.all([
        api.getHealthStats(),
        api.getHealthLogs()
      ]);
      setHealthStats(statsRes.data);
      setHealthLogs(logsRes.data);
    } catch (error) {
      console.error('Failed to load health data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.logHealth({
        weight: parseFloat(formData.weight) || undefined,
        calories: parseInt(formData.calories) || undefined,
        waterIntake: parseFloat(formData.waterIntake) || undefined,
        sleep: parseFloat(formData.sleep) || undefined,
        steps: parseInt(formData.steps) || undefined
      });
      setShowModal(false);
      setFormData({ weight: '', calories: '', waterIntake: '', sleep: '', steps: '' });
      loadHealthData();
    } catch (error) {
      console.error('Failed to log health data:', error);
    }
  };

  const calculateHealthScore = () => {
    let score = 70;
    if (healthStats.waterIntake >= 2) score += 10;
    if (healthStats.sleep >= 7) score += 10;
    if (healthStats.calories >= 1500 && healthStats.calories <= 2500) score += 10;
    return Math.min(score, 100);
  };

  const weightData = healthLogs.slice(0, 7).reverse().map(log => ({
    date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    weight: log.weight || 0
  }));

  const calorieData = healthLogs.slice(0, 7).reverse().map(log => ({
    date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    calories: log.calories || 0
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-ayurvedic-light to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold text-ayurvedic-dark mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600">Track your wellness journey</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp size={32} />
              <span className="text-3xl font-bold">{calculateHealthScore()}</span>
            </div>
            <h3 className="text-lg font-semibold">Health Score</h3>
            <p className="text-sm opacity-90 mt-1">Overall wellness index</p>
          </div>

          <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Droplet size={32} />
              <span className="text-3xl font-bold">{healthStats.waterIntake || 0}L</span>
            </div>
            <h3 className="text-lg font-semibold">Water Intake</h3>
            <p className="text-sm opacity-90 mt-1">Today's hydration</p>
          </div>

          <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Flame size={32} />
              <span className="text-3xl font-bold">{healthStats.calories || 0}</span>
            </div>
            <h3 className="text-lg font-semibold">Calories</h3>
            <p className="text-sm opacity-90 mt-1">Today's intake</p>
          </div>

          <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Moon size={32} />
              <span className="text-3xl font-bold">{healthStats.sleep || 0}h</span>
            </div>
            <h3 className="text-lg font-semibold">Sleep</h3>
            <p className="text-sm opacity-90 mt-1">Last night's rest</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-display font-semibold text-ayurvedic-dark mb-4">
              Weight Trend
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="#8B7355" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-display font-semibold text-ayurvedic-dark mb-4">
              Calorie Trend
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={calorieData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="calories" stroke="#9CAF88" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profile Summary */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h3 className="text-xl font-display font-semibold text-ayurvedic-dark mb-4">
            Your Profile
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600">Height</p>
              <p className="text-lg font-semibold text-ayurvedic-dark">{user?.height || 'N/A'} cm</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Weight</p>
              <p className="text-lg font-semibold text-ayurvedic-dark">{user?.weight || 'N/A'} kg</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Activity Level</p>
              <p className="text-lg font-semibold text-ayurvedic-dark">{user?.activityLevel || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Age</p>
              <p className="text-lg font-semibold text-ayurvedic-dark">{user?.age || 'N/A'} years</p>
            </div>
          </div>
          {user?.diseases && user.diseases.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">Health Conditions:</p>
              <div className="flex flex-wrap gap-2">
                {user.diseases.map((disease, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-ayurvedic-light text-ayurvedic-dark rounded-full text-sm"
                  >
                    {disease}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Add Stats Button */}
        <button
          onClick={() => setShowModal(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-ayurvedic-primary text-white rounded-full shadow-2xl hover:bg-ayurvedic-dark transition-all transform hover:scale-110 flex items-center justify-center"
        >
          <Plus size={32} />
        </button>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-display font-bold text-ayurvedic-dark">
                  Add Today's Stats
                </h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Calories</label>
                  <input
                    type="number"
                    value={formData.calories}
                    onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Water Intake (L)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.waterIntake}
                    onChange={(e) => setFormData({ ...formData, waterIntake: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sleep (hours)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.sleep}
                    onChange={(e) => setFormData({ ...formData, sleep: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Steps</label>
                  <input
                    type="number"
                    value={formData.steps}
                    onChange={(e) => setFormData({ ...formData, steps: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-ayurvedic-primary text-white rounded-lg hover:bg-ayurvedic-dark transition-colors font-semibold"
                >
                  Save Stats
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
