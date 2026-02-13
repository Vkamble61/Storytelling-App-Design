import { useState } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Sparkles, BookOpen, Rocket, Search, Zap, Heart, GraduationCap, Smile, Calculator, Award, Video, Volume2, BookMarked, Headphones, Clock, Hourglass, User, Wand2, Check, X, Menu, LogOut, ChevronRight, Home, Library, Settings, Trash2, Edit } from 'lucide-react';
import elephantLogo from 'figma:asset/806db349fec4c4cfbe957355b132b71921d868c3.png';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'signup' | 'home' | 'setup' | 'customize' | 'library' | 'settings'>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Logo image
  const logoImage = elephantLogo;

  // Auth form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // Story setup states
  const [childName, setChildName] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [customTheme, setCustomTheme] = useState('');
  
  // Customization page states
  const [mediaType, setMediaType] = useState<'watch' | 'read' | 'medium'>('');
  const [storyLength, setStoryLength] = useState<'short' | 'large'>('');
  const [characterName, setCharacterName] = useState('');
  const [storyElements, setStoryElements] = useState('');

  // Mock saved stories for library
  const [savedStories] = useState([
    { id: 1, title: 'The Magical Dragon Adventure', theme: 'Adventure', date: '2026-02-10', childName: 'Emma' },
    { id: 2, title: 'Princess Lily\'s Fairy Tale', theme: 'Fairy Tale', date: '2026-02-08', childName: 'Lily' },
    { id: 3, title: 'Space Explorer Mission', theme: 'Science Fiction', date: '2026-02-05', childName: 'Max' },
  ]);

  const ageGroups = [
    { id: '0-3', label: '0-3 years' },
    { id: '3-7', label: '3-7 years' },
    { id: '8-14', label: '8-14 years' }
  ];

  const themes = [
    { name: 'Fairy Tale', icon: Sparkles, color: 'from-pink-400 to-purple-400' },
    { name: 'Adventure', icon: Rocket, color: 'from-orange-400 to-red-400' },
    { name: 'Science Fiction', icon: Zap, color: 'from-cyan-400 to-blue-400' },
    { name: 'Mystery', icon: Search, color: 'from-indigo-400 to-purple-500' },
    { name: 'Mythology', icon: BookOpen, color: 'from-amber-400 to-orange-400' },
    { name: 'Spiritual', icon: Heart, color: 'from-purple-400 to-pink-400' },
    { name: 'Educational', icon: GraduationCap, color: 'from-green-400 to-emerald-400' },
    { name: 'Humor', icon: Smile, color: 'from-yellow-400 to-orange-400' },
    { name: 'Mathematics', icon: Calculator, color: 'from-blue-400 to-cyan-400' },
    { name: 'Moral values', icon: Award, color: 'from-rose-400 to-pink-400' }
  ];

  const toggleTheme = (theme: string) => {
    setSelectedThemes(prev =>
      prev.includes(theme)
        ? prev.filter(t => t !== theme)
        : [...prev, theme]
    );
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setUserEmail(loginEmail);
    setCurrentPage('home');
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setUserEmail(signupEmail);
    setUserName(signupName);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail('');
    setUserName('');
    setCurrentPage('landing');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage('customize');
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      childName,
      ageGroup,
      themes: selectedThemes,
      customTheme: customTheme.trim() ? customTheme : undefined,
      mediaType,
      storyLength,
      characterName,
      storyElements
    });
    // Here you would generate the story
  };

  // Landing Page
  if (currentPage === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#9DCEF4] via-[#B5E5D8] to-[#C8E8C8]">
        {/* Navigation */}
        <nav className="bg-white/10 backdrop-blur-sm border-b border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-2">
                <img src={logoImage} alt="StoryVerse Logo" className="w-8 h-8 rounded-lg" />
                <span className="text-xl font-bold text-white">STORYVERSE</span>
              </div>
              
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-6">
                <a href="#features" className="text-white hover:text-white/80 transition-colors">Features</a>
                <a href="#pricing" className="text-white hover:text-white/80 transition-colors">Pricing</a>
                <button
                  onClick={() => setCurrentPage('login')}
                  className="text-white hover:text-white/80 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => setCurrentPage('signup')}
                  className="bg-white text-cyan-600 px-6 py-2 rounded-full font-semibold hover:bg-white/90 transition-all"
                >
                  Get Started
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="md:hidden text-white"
              >
                {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Mobile Menu */}
            {showMobileMenu && (
              <div className="md:hidden py-4 space-y-3">
                <a href="#features" className="block text-white hover:text-white/80 transition-colors">Features</a>
                <a href="#pricing" className="block text-white hover:text-white/80 transition-colors">Pricing</a>
                <button
                  onClick={() => setCurrentPage('login')}
                  className="block w-full text-left text-white hover:text-white/80 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => setCurrentPage('signup')}
                  className="block w-full bg-white text-cyan-600 px-6 py-2 rounded-full font-semibold hover:bg-white/90 transition-all"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Create Magical Stories for Your Children
              </h1>
              <p className="text-xl text-white/90 mb-8">
                Personalized, educational, and entertaining stories tailored to your child's interests and age group. Watch, read, or listen together!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button
                  onClick={() => setCurrentPage('signup')}
                  className="bg-white text-cyan-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/90 transform hover:scale-105 transition-all shadow-lg"
                >
                  Start Creating Stories
                </button>
                <button
                  onClick={() => setCurrentPage('login')}
                  className="bg-white/20 backdrop-blur text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/30 transition-all"
                >
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1637195141628-f0f75585a07f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHJlYWRpbmclMjBzdG9yeWJvb2t8ZW58MXx8fHwxNzcwOTM4MzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Children reading stories"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Why Choose StoryVerse?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/90 backdrop-blur rounded-3xl p-8 shadow-xl">
              <div className="bg-gradient-to-br from-purple-400 to-pink-400 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">Personalized Content</h3>
              <p className="text-gray-600">
                Every story is tailored to your child's name, age, and interests, making them the hero of their own adventure.
              </p>
            </div>

            <div className="bg-white/90 backdrop-blur rounded-3xl p-8 shadow-xl">
              <div className="bg-gradient-to-br from-cyan-400 to-blue-400 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">Multiple Formats</h3>
              <p className="text-gray-600">
                Choose to watch with animations, read together, or listen to narrated stories. Perfect for any time of day!
              </p>
            </div>

            <div className="bg-white/90 backdrop-blur rounded-3xl p-8 shadow-xl">
              <div className="bg-gradient-to-br from-green-400 to-emerald-400 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">Educational Value</h3>
              <p className="text-gray-600">
                Stories designed to teach moral values, mathematics, science, and more while entertaining your child.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Free Plan */}
            <div className="bg-white/90 backdrop-blur rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">Free</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-800">$0</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">5 stories per month</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Basic themes</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Read format only</span>
                </li>
              </ul>
              <button
                onClick={() => setCurrentPage('signup')}
                className="w-full bg-gray-200 text-gray-800 py-3 px-6 rounded-full font-semibold hover:bg-gray-300 transition-all"
              >
                Get Started
              </button>
            </div>

            {/* Premium Plan */}
            <div className="bg-white backdrop-blur rounded-3xl p-8 shadow-2xl border-4 border-cyan-400 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                POPULAR
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">Premium</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-800">$9.99</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Unlimited stories</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">All themes & genres</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Watch, read & listen formats</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Custom characters & elements</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Save & share stories</span>
                </li>
              </ul>
              <button
                onClick={() => setCurrentPage('signup')}
                className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-3 px-6 rounded-full font-semibold hover:from-cyan-500 hover:to-blue-600 transition-all shadow-lg"
              >
                Start Free Trial
              </button>
            </div>

            {/* Family Plan */}
            <div className="bg-white/90 backdrop-blur rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">Family</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-800">$14.99</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Everything in Premium</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Up to 5 children profiles</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Family sharing</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Priority support</span>
                </li>
              </ul>
              <button
                onClick={() => setCurrentPage('signup')}
                className="w-full bg-gradient-to-r from-purple-400 to-pink-400 text-white py-3 px-6 rounded-full font-semibold hover:from-purple-500 hover:to-pink-500 transition-all"
              >
                Get Started
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white/10 backdrop-blur-sm border-t border-white/20 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white/80">
            <p>&copy; 2026 StoryVerse. All rights reserved.</p>
          </div>
        </footer>
      </div>
    );
  }

  // Login Page
  if (currentPage === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#9DCEF4] via-[#B5E5D8] to-[#C8E8C8] flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <img src={logoImage} alt="StoryVerse Logo" className="w-10 h-10 rounded-lg" />
              <h1 className="text-3xl font-bold text-white">STORYVERSE</h1>
            </div>
            <p className="text-white/90">Welcome back!</p>
          </div>

          <div className="bg-white/95 backdrop-blur rounded-3xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Login to Your Account</h2>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="loginEmail" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  id="loginEmail"
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-full focus:outline-none focus:border-cyan-400 transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="loginPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  id="loginPassword"
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-full focus:outline-none focus:border-cyan-400 transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-400 to-blue-400 text-white py-3 px-6 rounded-full font-semibold hover:from-cyan-500 hover:to-blue-500 transform hover:scale-[1.02] transition-all shadow-lg"
              >
                Login
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Don't have an account?{' '}
                <button
                  onClick={() => setCurrentPage('signup')}
                  className="text-cyan-600 font-semibold hover:text-cyan-700"
                >
                  Sign up
                </button>
              </p>
              <button
                onClick={() => setCurrentPage('landing')}
                className="mt-3 text-gray-500 hover:text-gray-700 text-sm"
              >
                ← Back to home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Signup Page
  if (currentPage === 'signup') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#9DCEF4] via-[#B5E5D8] to-[#C8E8C8] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <img src={logoImage} alt="StoryVerse Logo" className="w-10 h-10 rounded-lg" />
              <h1 className="text-3xl font-bold text-white">STORYVERSE</h1>
            </div>
            <p className="text-white/90">Create your account</p>
          </div>

          <div className="bg-white/95 backdrop-blur rounded-3xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Sign Up</h2>
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label htmlFor="signupName" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  id="signupName"
                  type="text"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-full focus:outline-none focus:border-cyan-400 transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="signupEmail" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  id="signupEmail"
                  type="email"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-full focus:outline-none focus:border-cyan-400 transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="signupPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  id="signupPassword"
                  type="password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-full focus:outline-none focus:border-cyan-400 transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-400 to-blue-400 text-white py-3 px-6 rounded-full font-semibold hover:from-cyan-500 hover:to-blue-500 transform hover:scale-[1.02] transition-all shadow-lg"
              >
                Create Account
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <button
                  onClick={() => setCurrentPage('login')}
                  className="text-cyan-600 font-semibold hover:text-cyan-700"
                >
                  Login
                </button>
              </p>
              <button
                onClick={() => setCurrentPage('landing')}
                className="mt-3 text-gray-500 hover:text-gray-700 text-sm"
              >
                ← Back to home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Protected Pages (Setup & Customize) - Only accessible after login
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#9DCEF4] via-[#B5E5D8] to-[#C8E8C8] pb-20">
      {/* Top Navigation for Authenticated Users */}
      <nav className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-white" />
              <span className="text-xl font-bold text-white">STORYVERSE</span>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-white/90 text-sm hidden sm:inline">{userEmail}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-white hover:text-white/80 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-4 py-8">
        {/* Home Page */}
        {currentPage === 'home' && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Welcome, {userName || 'Friend'}!</h2>
              <p className="text-white/90 text-sm">Start creating magical stories</p>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/95 backdrop-blur rounded-3xl shadow-xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Quick Actions</h3>
              
              <button
                onClick={() => setCurrentPage('setup')}
                className="w-full flex items-center justify-between bg-gradient-to-r from-cyan-400 to-blue-400 text-white p-4 rounded-2xl hover:from-cyan-500 hover:to-blue-500 transition-all shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-full">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold">Create New Story</p>
                    <p className="text-sm opacity-90">Start a magical adventure</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => setCurrentPage('library')}
                className="w-full flex items-center justify-between bg-white border-2 border-gray-200 p-4 rounded-2xl hover:border-cyan-400 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-purple-400 to-pink-400 p-2 rounded-full">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-gray-800">My Library</p>
                    <p className="text-sm text-gray-600">View saved stories</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Recent Stories */}
            <div className="bg-white/95 backdrop-blur rounded-3xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Stories</h3>
              <div className="space-y-3">
                {savedStories.slice(0, 3).map((story) => (
                  <div key={story.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all cursor-pointer">
                    <div className="bg-gradient-to-br from-cyan-400 to-blue-400 p-3 rounded-xl">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{story.title}</p>
                      <p className="text-sm text-gray-600">{story.childName} • {story.theme}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl p-4 text-center">
                <p className="text-3xl font-bold text-cyan-600">{savedStories.length}</p>
                <p className="text-sm text-gray-600">Stories Created</p>
              </div>
              <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl p-4 text-center">
                <p className="text-3xl font-bold text-purple-600">∞</p>
                <p className="text-sm text-gray-600">Stories Remaining</p>
              </div>
            </div>
          </div>
        )}

        {/* Library Page */}
        {currentPage === 'library' && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">My Library</h2>
              <p className="text-white/90 text-sm">{savedStories.length} saved stories</p>
            </div>

            <div className="space-y-4">
              {savedStories.map((story) => (
                <div key={story.id} className="bg-white/95 backdrop-blur rounded-3xl shadow-xl p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{story.title}</h3>
                      <p className="text-sm text-gray-600">
                        {story.childName} • {story.theme}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{story.date}</p>
                    </div>
                    <div className="bg-gradient-to-br from-cyan-400 to-blue-400 p-3 rounded-xl">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4">
                    <button className="flex-1 bg-gradient-to-r from-cyan-400 to-blue-400 text-white py-2 px-4 rounded-full text-sm font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all">
                      Read Story
                    </button>
                    <button className="bg-gray-100 text-gray-600 p-2 rounded-full hover:bg-gray-200 transition-all">
                      <Edit className="w-5 h-5" />
                    </button>
                    <button className="bg-red-50 text-red-600 p-2 rounded-full hover:bg-red-100 transition-all">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {savedStories.length === 0 && (
              <div className="text-center py-12">
                <div className="bg-white/95 backdrop-blur rounded-3xl shadow-xl p-8">
                  <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">No stories yet</p>
                  <button
                    onClick={() => setCurrentPage('setup')}
                    className="bg-gradient-to-r from-cyan-400 to-blue-400 text-white py-3 px-6 rounded-full font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg"
                  >
                    Create Your First Story
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Settings Page */}
        {currentPage === 'settings' && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Settings</h2>
              <p className="text-white/90 text-sm">Manage your account</p>
            </div>

            {/* Account Settings */}
            <div className="bg-white/95 backdrop-blur rounded-3xl shadow-xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Account</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <p className="font-medium text-gray-800">Name</p>
                    <p className="text-sm text-gray-600">{userName || 'Not set'}</p>
                  </div>
                  <button className="text-cyan-600 hover:text-cyan-700">
                    <Edit className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <p className="font-medium text-gray-800">Email</p>
                    <p className="text-sm text-gray-600">{userEmail}</p>
                  </div>
                  <button className="text-cyan-600 hover:text-cyan-700">
                    <Edit className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium text-gray-800">Password</p>
                    <p className="text-sm text-gray-600">••••••••</p>
                  </div>
                  <button className="text-cyan-600 hover:text-cyan-700">
                    <Edit className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Subscription */}
            <div className="bg-white/95 backdrop-blur rounded-3xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Subscription</h3>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-gray-800">Current Plan</p>
                  <p className="text-sm text-gray-600">Premium - $9.99/month</p>
                </div>
                <button className="bg-gradient-to-r from-cyan-400 to-blue-400 text-white py-2 px-4 rounded-full text-sm font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all">
                  Upgrade
                </button>
              </div>
            </div>

            {/* Preferences */}
            <div className="bg-white/95 backdrop-blur rounded-3xl shadow-xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Preferences</h3>
              
              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <div>
                  <p className="font-medium text-gray-800">Notifications</p>
                  <p className="text-sm text-gray-600">Receive story updates</p>
                </div>
                <div className="bg-cyan-400 w-12 h-6 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full"></div>
                </div>
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-gray-800">Auto-save stories</p>
                  <p className="text-sm text-gray-600">Save generated stories</p>
                </div>
                <div className="bg-cyan-400 w-12 h-6 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full bg-red-50 text-red-600 py-3 px-6 rounded-full font-semibold hover:bg-red-100 transition-all"
            >
              Logout
            </button>
          </div>
        )}

        {/* Setup Page */}
        {currentPage === 'setup' && (
          <div>
            <div className="text-center mb-6">
              <p className="text-white/90 text-sm">Create Your Story</p>
            </div>
            <div className="bg-white/95 backdrop-blur rounded-3xl shadow-xl overflow-hidden">
              {/* Elephant Image */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-300 to-cyan-300">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1626683257132-167621a25f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwZWxlcGhhbnQlMjBjdXRlfGVufDF8fHx8MTc3MDkzMDQ4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Baby Elephant"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Child Name */}
                <div className="space-y-2">
                  <label htmlFor="childName" className="block text-sm font-semibold text-gray-700">
                    1. Child's Name
                  </label>
                  <input
                    id="childName"
                    type="text"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full px-4 py-2.5 bg-white border-2 border-gray-200 rounded-full focus:outline-none focus:border-cyan-400 transition-all text-gray-700 placeholder:text-gray-400"
                    required
                  />
                </div>

                {/* Age Group */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    2. Age Group
                  </label>
                  <div className="flex gap-2">
                    {ageGroups.map((group) => (
                      <label
                        key={group.id}
                        className={`flex-1 text-center py-2.5 px-3 rounded-full border-2 cursor-pointer transition-all text-sm ${
                          ageGroup === group.id
                            ? 'bg-cyan-400 border-cyan-400 text-white'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-cyan-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="ageGroup"
                          value={group.id}
                          checked={ageGroup === group.id}
                          onChange={(e) => setAgeGroup(e.target.value)}
                          className="sr-only"
                          required
                        />
                        {group.label}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Themes */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    3. Themes
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {themes.map((theme) => {
                      const Icon = theme.icon;
                      const isSelected = selectedThemes.includes(theme.name);
                      return (
                        <button
                          key={theme.name}
                          type="button"
                          onClick={() => toggleTheme(theme.name)}
                          className={`relative aspect-square rounded-2xl bg-gradient-to-br ${theme.color} p-3 flex flex-col items-center justify-center gap-1 transition-all hover:scale-105 ${
                            isSelected ? 'ring-4 ring-white shadow-lg' : 'shadow-md'
                          }`}
                        >
                          <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                          <span className="text-[9px] text-white font-semibold text-center leading-tight">
                            {theme.name}
                          </span>
                          {isSelected && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-md">
                              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Theme */}
                <div className="space-y-2">
                  <label htmlFor="customTheme" className="block text-sm font-semibold text-gray-700">
                    Other (Add your custom theme)
                  </label>
                  <input
                    id="customTheme"
                    type="text"
                    value={customTheme}
                    onChange={(e) => setCustomTheme(e.target.value)}
                    placeholder="e.g., Space Pirates Adventure"
                    maxLength={50}
                    className="w-full px-4 py-2.5 bg-white border-2 border-gray-200 rounded-full focus:outline-none focus:border-cyan-400 transition-all text-gray-700 placeholder:text-gray-400"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-400 to-blue-400 text-white py-3 px-6 rounded-full font-semibold hover:from-cyan-500 hover:to-blue-500 transform hover:scale-[1.02] transition-all shadow-lg"
                >
                  NEXT →
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Customization Page */}
        {currentPage === 'customize' && (
          <div className="space-y-8 px-2">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-white mb-1">Customize Your Experience</h2>
            </div>

            <form onSubmit={handleFinalSubmit} className="space-y-8">
              {/* Media Type */}
              <div className="space-y-4">
                <label className="block text-base font-medium text-white text-center">
                  1. Media Type
                </label>
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setMediaType('watch')}
                    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-full transition-all ${
                      mediaType === 'watch'
                        ? 'bg-white shadow-lg'
                        : 'bg-white/90 hover:bg-white'
                    }`}
                  >
                    <div className="bg-red-500 text-white p-2.5 rounded-full">
                      <Video className="w-5 h-5" />
                    </div>
                    <span className="text-gray-600 flex-1 text-left">Watch and Listen</span>
                    <BookMarked className="w-6 h-6 text-gray-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setMediaType('read')}
                    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-full transition-all ${
                      mediaType === 'read'
                        ? 'bg-white shadow-lg'
                        : 'bg-white/90 hover:bg-white'
                    }`}
                  >
                    <div className="bg-purple-400 text-white p-2.5 rounded-full">
                      <Volume2 className="w-5 h-5" />
                    </div>
                    <span className="text-gray-600 flex-1 text-left">Read on their own</span>
                    <Headphones className="w-6 h-6 text-gray-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setMediaType('medium')}
                    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-full transition-all ${
                      mediaType === 'medium'
                        ? 'bg-white shadow-lg'
                        : 'bg-white/90 hover:bg-white'
                    }`}
                  >
                    <div className="bg-gray-400 text-white p-2.5 rounded-full">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="text-gray-600 flex-1 text-left">Medium (7 mins)</span>
                    <Hourglass className="w-6 h-6 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Story Length */}
              <div className="space-y-4">
                <label className="block text-base font-medium text-white text-center">
                  2. Story Length
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStoryLength('short')}
                    className={`flex-1 py-3.5 rounded-full transition-all ${
                      storyLength === 'short'
                        ? 'bg-white shadow-lg text-gray-700 font-medium'
                        : 'bg-white/90 hover:bg-white text-gray-600'
                    }`}
                  >
                    Short (2 mins)
                  </button>
                  <button
                    type="button"
                    onClick={() => setStoryLength('large')}
                    className={`flex-1 py-3.5 rounded-full transition-all ${
                      storyLength === 'large'
                        ? 'bg-white shadow-lg text-gray-700 font-medium'
                        : 'bg-white/90 hover:bg-white text-gray-600'
                    }`}
                  >
                    Large (20 mins)
                  </button>
                </div>
              </div>

              {/* Personalize Story */}
              <div className="space-y-4">
                <label className="block text-base font-medium text-white text-center">
                  3. Personalize Your Story
                </label>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 bg-white rounded-full px-4 py-3">
                    <div className="bg-purple-400 text-white p-2.5 rounded-full">
                      <User className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      value={characterName}
                      onChange={(e) => setCharacterName(e.target.value)}
                      placeholder="Princess Lily"
                      className="flex-1 bg-transparent focus:outline-none text-gray-600 placeholder:text-gray-400"
                    />
                  </div>

                  <div className="flex items-center gap-4 bg-white rounded-full px-4 py-3">
                    <div className="bg-blue-400 text-white p-2.5 rounded-full">
                      <Wand2 className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      value={storyElements}
                      onChange={(e) => setStoryElements(e.target.value)}
                      placeholder="Sparkle, Dragon, Rainbow"
                      className="flex-1 bg-transparent focus:outline-none text-gray-600 placeholder:text-gray-400"
                    />
                  </div>
                </div>
              </div>

              {/* Next Button */}
              <div className="pt-4 flex justify-center">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-3.5 px-16 rounded-full font-semibold hover:from-cyan-500 hover:to-blue-600 transform hover:scale-[1.02] transition-all shadow-lg"
                >
                  NEXT ›
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-around py-3">
          <button
            onClick={() => setCurrentPage('home')}
            className={`flex flex-col items-center gap-1 px-4 py-2 transition-colors ${
              currentPage === 'home'
                ? 'text-cyan-600'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Home className={`w-6 h-6 ${
              currentPage === 'home' ? 'fill-current' : ''
            }`} />
            <span className="text-xs font-medium">Home</span>
          </button>

          <button
            onClick={() => setCurrentPage('library')}
            className={`flex flex-col items-center gap-1 px-4 py-2 transition-colors ${
              currentPage === 'library'
                ? 'text-cyan-600'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Library className={`w-6 h-6 ${
              currentPage === 'library' ? 'fill-current' : ''
            }`} />
            <span className="text-xs font-medium">Library</span>
          </button>

          <button
            onClick={() => setCurrentPage('settings')}
            className={`flex flex-col items-center gap-1 px-4 py-2 transition-colors ${
              currentPage === 'settings'
                ? 'text-cyan-600'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Settings className={`w-6 h-6 ${
              currentPage === 'settings' ? 'fill-current' : ''
            }`} />
            <span className="text-xs font-medium">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}