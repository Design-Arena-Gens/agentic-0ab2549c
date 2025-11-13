import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, Weight, Ruler, Stethoscope, AlertCircle, CheckCircle } from 'lucide-react';

const ProfileSetup = () => {
  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    activityLevel: '',
    diseases: []
  });
  const [diseaseInput, setDiseaseInput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { updateProfile } = useAuth();
  const navigate = useNavigate();

  const addDisease = () => {
    if (diseaseInput.trim() && !formData.diseases.includes(diseaseInput.trim())) {
      setFormData({
        ...formData,
        diseases: [...formData.diseases, diseaseInput.trim()]
      });
      setDiseaseInput('');
    }
  };

  const removeDisease = (disease) => {
    setFormData({
      ...formData,
      diseases: formData.diseases.filter(d => d !== disease)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await updateProfile({
      height: parseFloat(formData.height),
      weight: parseFloat(formData.weight),
      activityLevel: formData.activityLevel,
      diseases: formData.diseases
    });

    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ayurvedic-light via-white to-ayurvedic-accent/20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-ayurvedic-primary to-ayurvedic-accent rounded-full mb-4">
              <Activity size={32} className="text-white" />
            </div>
            <h2 className="text-3xl font-display font-bold text-ayurvedic-dark">Complete Your Profile</h2>
            <p className="text-gray-600 mt-2">Help us personalize your wellness journey</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2">
              <AlertCircle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Height (cm)
                </label>
                <div className="relative">
                  <Ruler size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="number"
                    required
                    min="50"
                    max="300"
                    step="0.1"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none"
                    placeholder="170"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Weight (kg)
                </label>
                <div className="relative">
                  <Weight size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="number"
                    required
                    min="20"
                    max="300"
                    step="0.1"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none"
                    placeholder="65"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Activity Level
              </label>
              <div className="relative">
                <Activity size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  required
                  value={formData.activityLevel}
                  onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none appearance-none"
                >
                  <option value="">Select your activity level</option>
                  <option value="Sedentary">Sedentary (little or no exercise)</option>
                  <option value="Light">Light (exercise 1-3 days/week)</option>
                  <option value="Moderate">Moderate (exercise 3-5 days/week)</option>
                  <option value="Active">Active (exercise 6-7 days/week)</option>
                  <option value="Very Active">Very Active (intense exercise daily)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Health Conditions
              </label>
              <div className="flex space-x-2 mb-3">
                <div className="relative flex-1">
                  <Stethoscope size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={diseaseInput}
                    onChange={(e) => setDiseaseInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addDisease())}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none"
                    placeholder="e.g., Diabetes, Arthritis"
                  />
                </div>
                <button
                  type="button"
                  onClick={addDisease}
                  className="px-6 py-3 bg-ayurvedic-accent text-white rounded-lg hover:bg-ayurvedic-primary transition-colors"
                >
                  Add
                </button>
              </div>

              {formData.diseases.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.diseases.map((disease, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 px-3 py-2 bg-ayurvedic-light text-ayurvedic-dark rounded-full"
                    >
                      <CheckCircle size={16} className="text-ayurvedic-accent" />
                      <span className="text-sm">{disease}</span>
                      <button
                        type="button"
                        onClick={() => removeDisease(disease)}
                        className="text-red-500 hover:text-red-700"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-gray-500 mt-2">
                Add any health conditions to get personalized recommendations
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-ayurvedic-primary text-white rounded-lg hover:bg-ayurvedic-dark transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving profile...' : 'Complete Setup'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;
