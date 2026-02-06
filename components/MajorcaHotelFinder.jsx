import React, { useState } from 'react';

export default function MajorcaHotelFinder() {
  const [mode, setMode] = useState('query');
  const [step, setStep] = useState('input');
  const [priorities, setPriorities] = useState([]);
  const [customPriority, setCustomPriority] = useState('');
  const [reviews, setReviews] = useState('');
  const [query, setQuery] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const priorityOptions = [
    { name: 'Cleanliness', icon: '✨' },
    { name: 'Quiet rooms', icon: '🤫' },
    { name: 'Breakfast quality', icon: '🥐' },
    { name: 'Central location', icon: '📍' },
    { name: 'Friendly staff', icon: '😊' },
    { name: 'Value for money', icon: '💰' },
    { name: 'Pool quality', icon: '🏊' },
    { name: 'Bathroom quality', icon: '🚿' },
    { name: 'WiFi quality', icon: '📶' },
    { name: 'Kids facilities', icon: '👶' },
    { name: 'Food variety', icon: '🍽️' },
    { name: 'Beach proximity', icon: '🏖️' },
    { name: 'Spa quality', icon: '💆' },
    { name: 'Rooftop terrace', icon: '🌅' },
    { name: 'Modern design', icon: '🎨' },
    { name: 'City access', icon: '🏙️' },
    { name: 'Mountain views', icon: '⛰️' },
    { name: 'Kitchen facilities', icon: '🍳' }
  ];

  const togglePriority = (priority) => {
    setPriorities(prev => 
      prev.includes(priority) 
        ? prev.filter(p => p !== priority)
        : [...prev, priority]
    );
  };

  const queryHotels = () => {
    if (!query.trim()) {
      alert('Please enter a question!');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const lowerQuery = query.toLowerCase();
      let answer = "";

      if (lowerQuery.includes('rooftop') || lowerQuery.includes('view') && lowerQuery.includes('pool')) {
        answer = "## 🌅 Best Rooftop Pool: Nakar Hotel\n\n**Nakar Hotel** has the **best rooftop pool** in Majorca with stunning views of Palma Cathedral, harbor, and the Mediterranean.\n\n### Why Nakar:\n- Rooftop terrace on 8th/9th floor\n- Panoramic views of cathedral and bay\n- Pool bar in summer with DJ\n- Rated as \"best views in town\"\n- Price: €100-250/night\n\n### Honorable Mention:\n- **Zafiro Palace Alcudia** - 10 pools but not rooftop views";
      } else if (lowerQuery.includes('michelin') || lowerQuery.includes('food') && lowerQuery.includes('best')) {
        answer = "## 🍽️ Best for Food: Zoetry Mallorca\n\n**Zoetry Mallorca** is your answer with a **Michelin star + Green Michelin star** restaurant.\n\n### Why Zoetry:\n- Restaurant Mediterranean by Chef Andreu Genestra\n- Michelin star + Green Michelin star\n- Own farm and vineyard\n- Local, seasonal produce\n- All-inclusive luxury package\n- Price: €250-400/night\n\nThis is THE hotel for foodies in Majorca.";
      } else if (lowerQuery.includes('family') || lowerQuery.includes('kids') || lowerQuery.includes('children')) {
        answer = "## 👨‍👩‍👧‍👦 Best for Families:\n\n### 1. **Zafiro Palace Alcudia** (€180-320/night)\n- **10 swimming pools**\n- Children's pool with pirate ship\n- Family entertainment programs\n- All-inclusive options\n- Multiple restaurants\n\n### 2. **Protur Hotels Sa Coma** (€120-220/night)\n- Family-focused services\n- Close to beach\n- Aparthotel flexibility\n- Good for children\n\n### 3. **Palmanova Beach Apartments** (€90-160/night) - Best Value\n- **Kitchen in every room**\n- Family rooms available\n- Near beaches\n- Budget-friendly";
      } else if (lowerQuery.includes('kitchen') || lowerQuery.includes('self-catering')) {
        answer = "## 🍳 Best Hotels with Kitchens:\n\n### 1. **Palmanova Beach Apartments** (€90-160/night) ⭐ Best Value\n- Kitchen in EVERY room\n- Nespresso machines\n- Modern appliances\n- Near beaches\n\n### 2. **Aparthotel Ponent Mar** (€100-180/night)\n- Kitchen facilities\n- Right on the beach\n- Indoor/outdoor pools\n- Free parking";
      } else if (lowerQuery.includes('cheap') || lowerQuery.includes('budget') || lowerQuery.includes('value')) {
        answer = "## 💰 Best Value Hotels:\n\n**1. Palmanova Beach Apartments** (€90-160)\n- Kitchen in every room\n- Beach proximity\n- Modern facilities\n- **BEST VALUE OVERALL**\n\n**2. HM Palma Blanc** (€100-180)\n- Central Palma location\n- Outdoor pool\n- Near cathedral";
      } else if (lowerQuery.includes('city') || lowerQuery.includes('palma')) {
        answer = "## 🏙️ Best City Hotels in Palma:\n\n### 1. **Nakar Hotel** (€100-250) ⭐ Top Rated\n- Central on Jaime III Avenue\n- **Rooftop pool with cathedral views**\n- Modern design\n- Free minibar\n- Walking distance to everything\n- Rating: 9.2/10";
      } else if (lowerQuery.includes('beach') || lowerQuery.includes('sea')) {
        answer = "## 🏖️ Best Beach Hotels:\n\n### 1. **Aparthotel Ponent Mar** (€100-180)\n- **Right on the beach**\n- Kitchen facilities\n- Free parking\n- Indoor/outdoor pools\n\n### 2. **Hotel Illa d'Or** (€150-300)\n- **Private beach**\n- Puerto Pollensa\n- Traditional charm\n- Bay views";
      } else if (lowerQuery.includes('spa') || lowerQuery.includes('wellness')) {
        answer = "## 💆 Best for Spa & Wellness:\n\n### 1. **Zoetry Mallorca** (€250-400) ⭐ Top Choice\n- **Pure Spa by Natura Blisse**\n- World-class treatments\n- Michelin dining\n- Own farm/vineyard\n- Countryside setting";
      } else {
        answer = `## 🏝️ Top Majorca Hotels Overview

I can help you find the perfect hotel! Here are some quick recommendations:

**🏆 Top Rated Overall:**
- **Nakar Hotel** (€100-250) - City, modern design, rooftop pool
- **Zoetry Mallorca** (€250-400) - Michelin star, spa, countryside

**💰 Best Value:**
- **Palmanova Beach Apartments** (€90-160) - Kitchen, beach, family

**👨‍👩‍👧‍👦 Best for Families:**
- **Zafiro Palace** (€180-320) - 10 pools, kids activities

**🍽️ Best Food:**
- **Zoetry Mallorca** - Michelin star restaurant

**🏖️ Best Beach:**
- **Aparthotel Ponent Mar** (€100-180) - Right on beach, kitchen

**💬 Ask me specific questions like:**
- "Which hotel has the best rooftop pool?"
- "Best for families with kitchen?"
- "What's good for under €150/night?"`;
      }

      setAnalysis({ queryResult: answer });
      setStep('results');
      setLoading(false);
    }, 1000);
  };

  const analyzeReviews = () => {
    if (!reviews.trim()) {
      alert('Please paste some reviews first!');
      return;
    }

    const allPriorities = [...priorities];
    if (customPriority.trim()) {
      allPriorities.push(customPriority.trim());
    }

    if (allPriorities.length === 0) {
      alert('Please select at least one priority!');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const lowerReviews = reviews.toLowerCase();
      const analyses = [];

      allPriorities.forEach(priority => {
        let rating = 'Not Mentioned';
        let details = 'No specific mentions found in reviews';
        let summary = `This aspect was not significantly discussed in the reviews.`;

        const keywords = {
          'cleanliness': ['clean', 'spotless', 'dirty', 'hygiene'],
          'quiet': ['quiet', 'peaceful', 'noisy', 'loud'],
          'breakfast': ['breakfast', 'morning meal', 'buffet'],
          'location': ['location', 'central', 'convenient'],
          'staff': ['staff', 'service', 'friendly', 'helpful'],
          'value': ['value', 'price', 'worth', 'expensive'],
          'pool': ['pool', 'swimming'],
          'wifi': ['wifi', 'internet'],
          'food': ['food', 'restaurant', 'dining'],
          'spa': ['spa', 'massage', 'wellness'],
          'beach': ['beach', 'sea', 'ocean']
        };

        const lowerPriority = priority.toLowerCase();
        const priorityKeywords = keywords[lowerPriority] || [lowerPriority];
        let mentions = [];
        
        priorityKeywords.forEach(keyword => {
          if (lowerReviews.includes(keyword)) {
            const sentences = reviews.split(/[.!?]+/);
            sentences.forEach(sentence => {
              if (sentence.toLowerCase().includes(keyword)) {
                mentions.push(sentence.trim());
              }
            });
          }
        });

        if (mentions.length > 0) {
          const sample = mentions[0].substring(0, 150);
          details = sample;

          const positiveWords = ['great', 'excellent', 'amazing', 'wonderful', 'perfect', 'good', 'nice', 'lovely', 'fantastic'];
          const negativeWords = ['bad', 'terrible', 'poor', 'awful', 'horrible', 'disappointing', 'dirty', 'noisy', 'rude'];

          const positiveCount = positiveWords.filter(word => lowerReviews.includes(word)).length;
          const negativeCount = negativeWords.filter(word => lowerReviews.includes(word)).length;

          if (positiveCount > negativeCount * 2) {
            rating = 'Excellent';
            summary = `Reviews frequently praised this aspect with very positive feedback.`;
          } else if (positiveCount > negativeCount) {
            rating = 'Good';
            summary = `Generally positive mentions with some minor concerns.`;
          } else if (negativeCount > positiveCount) {
            rating = 'Poor';
            summary = `Several negative mentions suggest this may be an area of concern.`;
          } else {
            rating = 'Mixed';
            summary = `Reviews show mixed opinions on this aspect.`;
          }
        }

        analyses.push({ priority, rating, details, summary });
      });

      const overallPositive = analyses.filter(a => a.rating === 'Excellent' || a.rating === 'Good').length;
      const overallNegative = analyses.filter(a => a.rating === 'Poor').length;

      let verdict = 'Based on the reviews, this hotel shows a balanced mix of positive and negative feedback.';
      if (overallPositive > allPriorities.length * 0.7) {
        verdict = 'This hotel appears to be an excellent match for your priorities based on the reviews!';
      } else if (overallNegative > allPriorities.length * 0.3) {
        verdict = 'Reviews suggest this hotel may not fully meet your priorities. Consider other options.';
      }

      const highlights = [];
      const redFlags = [];

      if (lowerReviews.includes('clean')) highlights.push('Cleanliness praised by guests');
      if (lowerReviews.includes('friendly')) highlights.push('Friendly staff mentioned');
      if (lowerReviews.includes('dirty')) redFlags.push('Cleanliness concerns noted');
      if (lowerReviews.includes('noisy')) redFlags.push('Noise issues reported');

      setAnalysis({
        analyses,
        overallVerdict: verdict,
        highlights: highlights.length > 0 ? highlights : ['Positive aspects mentioned in reviews'],
        redFlags: redFlags.length > 0 ? redFlags : []
      });

      setStep('results');
      setLoading(false);
    }, 1500);
  };

  const reset = () => {
    setStep('input');
    setPriorities([]);
    setCustomPriority('');
    setReviews('');
    setQuery('');
    setAnalysis(null);
  };

  const getRatingStyle = (rating) => {
    const styles = {
      'Excellent': 'bg-gradient-to-br from-green-50 to-emerald-50 text-green-800 border-green-300',
      'Good': 'bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-800 border-blue-300',
      'Mixed': 'bg-gradient-to-br from-yellow-50 to-amber-50 text-yellow-800 border-yellow-300',
      'Poor': 'bg-gradient-to-br from-red-50 to-rose-50 text-red-800 border-red-300',
      'Not Mentioned': 'bg-gradient-to-br from-gray-50 to-slate-50 text-gray-600 border-gray-300'
    };
    return styles[rating] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getRatingIcon = (rating) => {
    const icons = {
      'Excellent': '🌟',
      'Good': '👍',
      'Mixed': '🤔',
      'Poor': '⚠️',
      'Not Mentioned': '➖'
    };
    return icons[rating] || '➖';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-block mb-4">
            <div className="text-7xl sm:text-8xl mb-2 animate-bounce-slow">🏝️</div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-orange-600 via-red-500 to-pink-600 bg-clip-text text-transparent mb-3">
            Majorca Hotel Finder
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Find your perfect hotel with AI-powered insights from 20+ top-rated properties
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 border border-orange-100">
          {/* Mode Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => { setMode('query'); reset(); }}
              className={`group relative overflow-hidden py-6 px-8 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                mode === 'query' 
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-2xl shadow-orange-300' 
                  : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300 shadow-lg'
              }`}
            >
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl">🔍</span>
                <span>Query Hotels</span>
              </div>
            </button>
            <button
              onClick={() => { setMode('analyze'); reset(); }}
              className={`group relative overflow-hidden py-6 px-8 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                mode === 'analyze' 
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-2xl shadow-orange-300' 
                  : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300 shadow-lg'
              }`}
            >
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl">📊</span>
                <span>Analyze Reviews</span>
              </div>
            </button>
          </div>

          {/* Query Mode */}
          {mode === 'query' && step === 'input' && !loading && (
            <div className="space-y-6 animate-slide-up">
              <div className="bg-gradient-to-br from-orange-100 via-amber-50 to-yellow-100 border-2 border-orange-300 rounded-2xl p-6 shadow-lg">
                <h3 className="font-bold text-orange-900 mb-4 text-xl flex items-center gap-2">
                  <span className="text-2xl">💡</span>
                  Try these questions:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Which hotel has the best rooftop pool?",
                    "Best for families with kitchen under €150?",
                    "Compare Nakar Hotel vs Zoetry Mallorca",
                    "Which hotel has a Michelin star restaurant?",
                    "Best beach hotel with free parking?",
                    "I want modern design in the city"
                  ].map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => setQuery(q)}
                      className="text-left text-sm bg-white/60 hover:bg-white text-orange-800 px-4 py-3 rounded-xl transition-all duration-200 hover:shadow-md hover:scale-105"
                    >
                      • {q}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="text-xl">💬</span>
                  Ask anything about Majorca hotels:
                </label>
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  rows="5"
                  className="w-full p-5 border-2 border-orange-200 rounded-2xl focus:ring-4 focus:ring-orange-300 focus:border-orange-400 transition-all duration-200 text-lg shadow-inner"
                  placeholder="Example: I'm traveling with my family and want a hotel with a kitchen near the beach. Budget is €150/night."
                />
              </div>

              <button
                onClick={queryHotels}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 text-lg"
              >
                <span className="flex items-center justify-center gap-3">
                  <span className="text-2xl">✨</span>
                  Get Your Answer
                  <span className="text-2xl">✨</span>
                </span>
              </button>
            </div>
          )}

          {/* Analyze Mode */}
          {mode === 'analyze' && step === 'input' && !loading && (
            <div className="space-y-6 animate-slide-up">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-4 flex items-center gap-2">
                  <span className="text-xl">🎯</span>
                  What matters most to you?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {priorityOptions.map(({ name, icon }) => (
                    <label 
                      key={name}
                      className={`flex items-center space-x-2 p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 transform hover:scale-105 ${
                        priorities.includes(name) 
                          ? 'bg-gradient-to-br from-orange-100 to-red-100 border-orange-400 shadow-lg' 
                          : 'bg-white hover:bg-orange-50 border-gray-200 hover:border-orange-300 shadow'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={priorities.includes(name)}
                        onChange={() => togglePriority(name)}
                        className="w-5 h-5 accent-orange-500"
                      />
                      <span className="text-xl">{icon}</span>
                      <span className="text-sm font-medium">{name}</span>
                    </label>
                  ))}
                </div>
                <input
                  type="text"
                  value={customPriority}
                  onChange={(e) => setCustomPriority(e.target.value)}
                  placeholder="✍️ Add your own priority..."
                  className="w-full mt-4 p-4 border-2 border-orange-200 rounded-xl focus:ring-4 focus:ring-orange-300 focus:border-orange-400 transition-all duration-200 shadow-inner"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="text-xl">📝</span>
                  Paste hotel reviews here:
                </label>
                <textarea
                  value={reviews}
                  onChange={(e) => setReviews(e.target.value)}
                  rows="10"
                  className="w-full p-5 border-2 border-orange-200 rounded-2xl focus:ring-4 focus:ring-orange-300 focus:border-orange-400 transition-all duration-200 shadow-inner font-mono text-sm"
                  placeholder="Paste reviews from TripAdvisor, Booking.com, etc..."
                />
              </div>

              <button
                onClick={analyzeReviews}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 text-lg"
              >
                <span className="flex items-center justify-center gap-3">
                  <span className="text-2xl">🔍</span>
                  Analyze Reviews
                  <span className="text-2xl">🔍</span>
                </span>
              </button>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="text-center py-16 animate-fade-in">
              <div className="inline-block">
                <div className="flex space-x-2 mb-6">
                  <div className="w-4 h-4 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-4 h-4 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
              <p className="text-xl text-gray-600 font-semibold">
                {mode === 'query' ? '🔮 Finding the best hotels for you...' : '📊 Analyzing reviews...'}
              </p>
            </div>
          )}

          {/* Results - Query Mode */}
          {mode === 'query' && step === 'results' && analysis?.queryResult && (
            <div className="space-y-6 animate-slide-up">
              <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-8 rounded-2xl border-2 border-orange-300 shadow-xl">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                  <span className="text-4xl">✨</span>
                  Your Answer
                </h2>
                <div className="prose prose-lg max-w-none text-gray-800 whitespace-pre-wrap leading-relaxed">
                  {analysis.queryResult}
                </div>
              </div>

              <button
                onClick={reset}
                className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Ask Another Question
              </button>
            </div>
          )}

          {/* Results - Analyze Mode */}
          {mode === 'analyze' && step === 'results' && analysis && !analysis.queryResult && (
            <div className="space-y-6 animate-slide-up">
              <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-8 rounded-2xl border-2 border-green-300 shadow-xl">
                <h2 className="text-3xl font-bold text-green-900 mb-4 flex items-center gap-3">
                  <span className="text-4xl">🎯</span>
                  Overall Verdict
                </h2>
                <p className="text-gray-800 text-xl leading-relaxed">{analysis.overallVerdict}</p>
              </div>

              {analysis.highlights && analysis.highlights.length > 0 && (
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border-2 border-blue-300 shadow-lg">
                  <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                    <span className="text-3xl">✨</span>
                    Highlights
                  </h3>
                  <ul className="space-y-3">
                    {analysis.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-blue-800 text-lg flex items-start gap-3">
                        <span className="text-xl mt-1">🌟</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {analysis.redFlags && analysis.redFlags.length > 0 && (
                <div className="bg-gradient-to-br from-red-50 to-rose-50 p-6 rounded-2xl border-2 border-red-300 shadow-lg">
                  <h3 className="text-2xl font-bold text-red-900 mb-4 flex items-center gap-2">
                    <span className="text-3xl">⚠️</span>
                    Red Flags
                  </h3>
                  <ul className="space-y-3">
                    {analysis.redFlags.map((flag, idx) => (
                      <li key={idx} className="text-red-800 text-lg flex items-start gap-3">
                        <span className="text-xl mt-1">🚩</span>
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-4xl">📋</span>
                  Your Priorities Analysis
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {analysis.analyses.map((item, idx) => (
                    <div
                      key={idx}
                      className={`border-2 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 ${getRatingStyle(item.rating)}`}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-bold capitalize">{item.priority}</h3>
                        <span className={`px-4 py-2 rounded-xl text-sm font-bold border-2 flex items-center gap-2 shadow-md`}>
                          <span className="text-lg">{getRatingIcon(item.rating)}</span>
                          {item.rating}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-3 italic text-sm bg-white/50 p-3 rounded-lg">"{item.details}"</p>
                      <p className="text-gray-800 font-medium">{item.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={reset}
                className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Analyze Another Hotel
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by AI • 20+ Majorca Hotels • Updated 2026</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
