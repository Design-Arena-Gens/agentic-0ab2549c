import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Send, Bot, User, Sparkles } from 'lucide-react';

const Chatbot = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      content: `Namaste ${user?.name || 'there'}! I'm your Ayurvedic wellness guide. I can help you with personalized food recommendations, answer questions about Ayurveda, and provide guidance for your health concerns. How can I assist you today?`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    // Simple keyword-based responses
    if (lowerMessage.includes('diabetes') || lowerMessage.includes('sugar')) {
      return "For diabetes management, I recommend:\n\n1. **Bitter Gourd (Karela)**: Helps regulate blood sugar\n2. **Fenugreek Seeds**: Soak overnight and consume in the morning\n3. **Amla (Indian Gooseberry)**: Rich in antioxidants\n4. **Turmeric**: Anti-inflammatory properties\n\nAlso maintain regular meal times, include whole grains, and practice yoga for 30 minutes daily. Always consult with your healthcare provider for personalized advice.";
    }

    if (lowerMessage.includes('weight') || lowerMessage.includes('obesity') || lowerMessage.includes('lose')) {
      return "For healthy weight management:\n\n1. **Triphala**: Take before bed for detoxification\n2. **Warm water with honey and lemon**: First thing in the morning\n3. **Ginger tea**: Boosts metabolism\n4. **Moong dal khichdi**: Easy to digest, nutritious\n\nPractice mindful eating, chew food thoroughly, and maintain regular exercise. Avoid heavy meals after sunset.";
    }

    if (lowerMessage.includes('digestion') || lowerMessage.includes('stomach') || lowerMessage.includes('acidity')) {
      return "For better digestion:\n\n1. **Jeera (Cumin) Water**: Drink after meals\n2. **Ajwain (Carom Seeds)**: Natural digestive aid\n3. **Ginger**: Fresh ginger before meals\n4. **Buttermilk**: With a pinch of rock salt\n\nEat in a calm environment, avoid cold water with meals, and don't lie down immediately after eating.";
    }

    if (lowerMessage.includes('stress') || lowerMessage.includes('anxiety') || lowerMessage.includes('mental')) {
      return "For stress and mental wellness:\n\n1. **Ashwagandha**: Adaptogenic herb for stress relief\n2. **Brahmi**: Enhances cognitive function\n3. **Warm milk with nutmeg**: Before bedtime\n4. **Tulsi (Holy Basil) tea**: Calming properties\n\nPractice pranayama (breathing exercises), meditation, and maintain a consistent sleep schedule.";
    }

    if (lowerMessage.includes('cold') || lowerMessage.includes('cough') || lowerMessage.includes('flu')) {
      return "For cold and cough relief:\n\n1. **Turmeric Golden Milk**: Anti-inflammatory and immunity booster\n2. **Ginger tea with honey**: Soothes throat\n3. **Tulsi leaves**: Boil in water and inhale steam\n4. **Black pepper and honey**: Natural cough suppressant\n\nStay warm, rest well, and stay hydrated with warm liquids.";
    }

    if (lowerMessage.includes('immunity') || lowerMessage.includes('immune')) {
      return "To boost immunity:\n\n1. **Chyawanprash**: Traditional Ayurvedic immunity tonic\n2. **Giloy**: Powerful immunomodulator\n3. **Amla**: Rich in Vitamin C\n4. **Turmeric milk**: Daily before bed\n\nMaintain proper sleep (7-8 hours), practice yoga, and eat seasonal, fresh foods.";
    }

    if (lowerMessage.includes('skin') || lowerMessage.includes('glow') || lowerMessage.includes('acne')) {
      return "For healthy, glowing skin:\n\n1. **Neem**: Purifies blood, fights acne\n2. **Turmeric face mask**: Mix with yogurt\n3. **Aloe vera**: Apply fresh gel\n4. **Amla juice**: Drink daily for inner glow\n\nStay hydrated, get adequate sleep, and protect skin from harsh sun. Internal health reflects externally.";
    }

    if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia')) {
      return "For better sleep:\n\n1. **Warm milk with nutmeg**: 30 minutes before bed\n2. **Ashwagandha**: Reduces stress and promotes sleep\n3. **Brahmi oil massage**: On scalp and feet\n4. **Chamomile tea**: Calming effect\n\nMaintain consistent sleep schedule, avoid screens 1 hour before bed, and create a peaceful sleeping environment.";
    }

    if (lowerMessage.includes('dosha') || lowerMessage.includes('vata') || lowerMessage.includes('pitta') || lowerMessage.includes('kapha')) {
      return "The three doshas are:\n\n**Vata** (Air + Space): Governs movement, creativity, flexibility\n**Pitta** (Fire + Water): Governs metabolism, digestion, intelligence\n**Kapha** (Earth + Water): Governs structure, stability, lubrication\n\nEveryone has a unique combination. Understanding your dominant dosha helps personalize your diet and lifestyle. Would you like guidance for a specific dosha?";
    }

    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
      return "You're welcome! I'm here to support your wellness journey. Feel free to ask anything about Ayurveda, nutrition, or natural remedies. Stay healthy! 🙏";
    }

    // Default response
    return "I understand you're interested in Ayurvedic wellness. I can help with:\n\n• Disease-specific food recommendations\n• Dosha balancing guidance\n• Natural remedies for common ailments\n• Lifestyle and dietary advice\n• Stress and mental wellness tips\n\nCould you please tell me more specifically what you'd like to know? For example, you can ask about managing specific conditions, improving digestion, boosting immunity, or understanding your dosha type.";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    // Simulate thinking delay
    setTimeout(() => {
      const botResponse = generateResponse(userMessage);
      setMessages(prev => [...prev, { role: 'bot', content: botResponse }]);
      setLoading(false);
    }, 1000);
  };

  const quickQuestions = [
    "How can I manage diabetes naturally?",
    "What foods boost immunity?",
    "Help with weight loss",
    "Tips for better digestion"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-ayurvedic-light to-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-ayurvedic-primary to-ayurvedic-accent rounded-full mb-4">
            <Bot size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-display font-bold text-ayurvedic-dark mb-2">
            Ayurvedic Wellness Chatbot
          </h1>
          <p className="text-gray-600">Ask me anything about Ayurvedic health and nutrition</p>
        </div>

        {/* Chat Container */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Messages */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`flex items-start space-x-3 max-w-[80%] ${
                    message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      message.role === 'user'
                        ? 'bg-ayurvedic-primary'
                        : 'bg-gradient-to-br from-ayurvedic-accent to-ayurvedic-primary'
                    }`}
                  >
                    {message.role === 'user' ? (
                      <User size={18} className="text-white" />
                    ) : (
                      <Bot size={18} className="text-white" />
                    )}
                  </div>
                  <div
                    className={`px-4 py-3 rounded-2xl ${
                      message.role === 'user'
                        ? 'bg-ayurvedic-primary text-white'
                        : 'bg-ayurvedic-light text-gray-800'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-ayurvedic-accent to-ayurvedic-primary flex items-center justify-center">
                    <Bot size={18} className="text-white" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-ayurvedic-light">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-ayurvedic-primary rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-ayurvedic-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-ayurvedic-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-6 py-4 border-t bg-gray-50">
              <p className="text-sm text-gray-600 mb-3 flex items-center space-x-2">
                <Sparkles size={16} className="text-ayurvedic-accent" />
                <span>Quick questions to get started:</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setInput(question);
                    }}
                    className="text-left px-4 py-2 bg-white border border-ayurvedic-light rounded-lg hover:bg-ayurvedic-light hover:border-ayurvedic-primary transition-all text-sm text-gray-700"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-6 border-t bg-white">
            <form onSubmit={handleSubmit} className="flex space-x-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Ayurvedic remedies, foods, or health tips..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayurvedic-primary focus:border-transparent outline-none"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-6 py-3 bg-ayurvedic-primary text-white rounded-lg hover:bg-ayurvedic-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          This chatbot provides general Ayurvedic guidance. Always consult healthcare professionals for medical advice.
        </p>
      </div>
    </div>
  );
};

export default Chatbot;
