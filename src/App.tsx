import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Target, 
  MessageCircle, 
  Gamepad2, 
  DollarSign, 
  Shield, 
  ArrowRight,
  User,
  Mail,
  Lock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  CheckCircle,
  Star,
  Menu,
  X,
  Camera,
  Users,
  Gift,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause
} from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    coupon: ''
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // ONLY YOUR UPLOADED IMAGES - NO FALLBACKS
const heroImages = [
  {
    src: '/MIAMOR-World-of-Love-min-1.png',
    alt: 'Mi Amor - Step into a World of Love and ambition',
    title: 'World of Love'
  },
  {
    src: '/MIAMOR-Find-Love-min.png',
    alt: 'Mi Amor - Find Love! Build Wealth Together',
    title: 'Find Love'
  },
  {
    src: '/MIAMOR-Love-Grows-min.png',
    alt: 'Mi Amor - Where Love Flows and Cash Grows',
    title: 'Love Grows'
  },
  {
    src: '/MIAMOR-Where-Love-meets-min.png',
    alt: 'Mi Amor - Where Love Meets Opportunity',
    title: 'Love Meets Opportunity'
  }
];

const galleryImages = [
  {
    src: '/MIAMOR-World-of-Love-min-1.png',
    title: 'World of Love',
    description: 'Step into a world of love and ambition at Mi Amor'
  },
  {
    src: '/MIAMOR-Find-Love-min.png',
    title: 'Find Love',
    description: 'Find Love! Build Wealth Together'
  },
  {
    src: '/MIAMOR-Love-Grows-min.png',
    title: 'Love Grows',
    description: 'Where Love Flows and Cash Grows'
  },
  {
    src: '/MIAMOR-Where-Love-meets-min.png',
    title: 'Where Love Meets Rewards',
    description: 'Where Love Meets Opportunity'
  }
];

  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % heroImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [heroImages.length, isAutoPlay]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const openTelegram = () => {
    window.open('https://t.me/Coachmide73', '_blank');
  };

  const openWhatsApp = () => {
    window.open('https://chat.whatsapp.com/DMgoare2PYV0bgrlf694EE?mode=ems_copy_t');
  };

  const openGalleryModal = (index: number) => {
    setSelectedGalleryImage(index);
    setIsGalleryModalOpen(true);
  };

  const nextGalleryImage = () => {
    setSelectedGalleryImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevGalleryImage = () => {
    setSelectedGalleryImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const nextHeroImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
  };

  const prevHeroImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-primary-500" />
              <span className="text-2xl font-bold text-gray-900">Mi Armor</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('features')} 
                className="text-gray-600 hover:text-primary-500 transition-colors"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('gallery')} 
                className="text-gray-600 hover:text-primary-500 transition-colors"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')} 
                className="text-gray-600 hover:text-primary-500 transition-colors"
              >
                How It Works
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')} 
                className="text-gray-600 hover:text-primary-500 transition-colors"
              >
                Reviews
              </button>
              <button 
                onClick={openTelegram}
                className="bg-primary-500 text-white px-6 py-2 rounded-full hover:bg-primary-600 transition-colors"
              >
                Sign In
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-primary-500 transition-colors"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-2 space-y-1">
              <button
                onClick={() => scrollToSection('features')}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-500 hover:bg-gray-50 rounded-md transition-colors"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('gallery')}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-500 hover:bg-gray-50 rounded-md transition-colors"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-500 hover:bg-gray-50 rounded-md transition-colors"
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-500 hover:bg-gray-50 rounded-md transition-colors"
              >
                Reviews
              </button>
              <button
                onClick={openTelegram}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-500 hover:bg-gray-50 rounded-md transition-colors"
              >
                Sign In
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with Your Uploaded Images ONLY */}
      <section className="relative pt-16 pb-20 overflow-hidden min-h-screen flex items-center">
        {/* Background Image Carousel - ONLY YOUR IMAGES */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading="eager"
                style={{ imageRendering: 'crisp-edges' }}
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
          ))}
        </div>

        {/* Hero Navigation Controls */}
        <button
          onClick={prevHeroImage}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        
        <button
          onClick={nextHeroImage}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Auto-play Control */}
        <button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className="absolute top-24 right-4 z-20 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
        >
          {isAutoPlay ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
        
        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in-up drop-shadow-2xl">
            Find Real Love.
            <span className="text-accent-400 block">Earn Real Rewards.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in-up drop-shadow-lg" style={{animationDelay: '0.2s'}}>
            Build connections while completing fun tasks that reward your time.
          </p>
          <div className="animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <button 
              onClick={openWhatsApp}
              className="bg-accent-400 text-gray-900 px-12 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-primary-600 transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Get Started
              <ArrowRight className="inline-block ml-2 h-5 w-5" />
            </button>
          </div>
          
          {/* Image Indicators */}
          <div className="flex justify-center space-x-2 mt-12">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImageIndex 
                    ? 'bg-accent-400 scale-125' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section - ONLY YOUR IMAGES */}
      <section id="gallery" className="py-20 bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Mi Armor Gallery
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore the beautiful world of Mi Armor through our promotional showcase
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:scale-105"
                onClick={() => openGalleryModal(index)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  style={{ imageRendering: 'crisp-edges' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-lg font-bold mb-1">{image.title}</h3>
                    <p className="text-sm text-white/90">{image.description}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Camera className="h-5 w-5 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Modal - ONLY YOUR IMAGES */}
      {isGalleryModalOpen && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setIsGalleryModalOpen(false)}
              className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-all duration-300"
            >
              <X className="h-6 w-6" />
            </button>
            
            <button
              onClick={prevGalleryImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            
            <button
              onClick={nextGalleryImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            
            <div className="text-center">
              <img
                src={galleryImages[selectedGalleryImage].src}
                alt={galleryImages[selectedGalleryImage].title}
                className="max-w-full max-h-[80vh] object-contain mx-auto rounded-lg shadow-2xl"
                style={{ imageRendering: 'crisp-edges' }}
              />
              <div className="mt-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{galleryImages[selectedGalleryImage].title}</h3>
                <p className="text-lg text-white/80">{galleryImages[selectedGalleryImage].description}</p>
              </div>
              
              {/* Gallery Indicators */}
              <div className="flex justify-center space-x-2 mt-6">
                {galleryImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedGalleryImage(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === selectedGalleryImage 
                        ? 'bg-accent-400 scale-125' 
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Mi Armor?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the perfect blend of romance and rewards with our innovative platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Match by Values, Not Just Looks</h3>
              <p className="text-gray-600">Connect with people who share your values, interests, and life goals for meaningful relationships.</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                <MessageCircle className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Real-Time Chat Experience</h3>
              <p className="text-gray-600">Connect instantly with secure messaging, video calls, and fun interactive features.</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Complete Daily Quests & Earn</h3>
              <p className="text-gray-600">Complete engaging challenges and activities that help you connect while earning rewards.</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mb-6">
                <Camera className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Earn by Sharing Photos or Reviews</h3>
              <p className="text-gray-600">Share your experiences and moments to earn rewards while helping others discover great places.</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 lg:col-span-1 md:col-span-2 lg:col-start-2">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Safe. Private. Vibes-Only Zone.</h3>
              <p className="text-gray-600">Your data and conversations are protected with end-to-end encryption and privacy controls.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Getting started is simple. Follow these three easy steps to begin your journey.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-accent-400 transition-colors duration-300">
                <User className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Step 1: Create Your Profile</h3>
              <p className="text-gray-600 max-w-sm mx-auto">
                Create your profile with or without a coupon and showcase your personality, interests, and what you're looking for.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-accent-400 transition-colors duration-300">
                <Gamepad2 className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Step 2: Join Daily Challenges</h3>
              <p className="text-gray-600 max-w-sm mx-auto">
                Join daily challenges, refer friends, or match with others through our engaging platform.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-accent-400 transition-colors duration-300">
                <DollarSign className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Step 3: Earn & Level Up</h3>
              <p className="text-gray-600 max-w-sm mx-auto">
                Earn real money and level up both your love life and wallet through meaningful interactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from real people who found love and earned rewards on Mi Armor
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-accent-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "I never thought I could find love AND earn money at the same time! Mi Armor changed my life completely. Met my soulmate and earned over $500 in my first month."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-bold border-4 border-accent-200">
                  S
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Sarah M.</h4>
                  <p className="text-gray-600 text-sm">Los Angeles, CA</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-accent-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "The platform is incredible! The matching algorithm is spot-on, and the daily tasks are actually fun. I've been here for 6 months and earned enough to pay my rent!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-bold border-4 border-accent-200">
                  M
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Michael R.</h4>
                  <p className="text-gray-600 text-sm">New York, NY</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-accent-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "Safe, secure, and genuinely effective. I was skeptical at first, but Mi Armor delivers on both love and rewards. Found my partner and financial freedom!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-bold border-4 border-accent-200">
                  E
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Emily T.</h4>
                  <p className="text-gray-600 text-sm">Chicago, IL</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="signup" className="py-20 bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join Mi Armor Today!
          </h2>
          <p className="text-xl text-primary-100 mb-12 max-w-2xl mx-auto">
            Start your journey to meaningful relationships and daily earnings. It's free to join!
          </p>
          
          <div className="flex justify-center">
            <button
              onClick={openWhatsApp}
              className="bg-white text-primary-600 px-12 py-6 rounded-full text-xl font-bold hover:bg-accent-400 hover:text-gray-900 transition-all duration-300 transform hover:scale-105 shadow-2xl border-4 border-accent-400"
            >
              Continue on WhatsApp
              <ArrowRight className="inline-block ml-3 h-6 w-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Coupon Modal */}
      {isCouponModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full mx-4 relative animate-fade-in">
            <button
              onClick={() => setIsCouponModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Gift className="h-8 w-8 text-accent-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Unlock Your Coupon Code 💡
              </h3>
              
              <p className="text-gray-600 mb-8">
                To start earning with Mi Armor, you'll need a coupon. Join our WhatsApp group to request yours.
              </p>
              
              <div className="space-y-4">
                <button
                  onClick={openWhatsApp}
                  className="w-full bg-green-500 text-white py-4 rounded-xl font-semibold hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Join WhatsApp Group
                </button>
                
                <button
                  onClick={() => setIsCouponModalOpen(false)}
                  className="w-full bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <Heart className="h-8 w-8 text-primary-500" />
                <span className="text-2xl font-bold text-gray-900">Mi Armor</span>
              </div>
              <p className="text-gray-600 max-w-md">
                Where meaningful relationships meet exciting daily earnings. Join thousands of users who have found love and financial freedom.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-primary-500 transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-600 hover:text-primary-500 transition-colors">Contact</a></li>
                <li><a href="#" className="text-gray-600 hover:text-primary-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-600 hover:text-primary-500 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="https://Wa.me/+2349120420075?text=Hello%20MiAmor%20official!%20I'm%20ready%20to%20get%20started%20on%20MiAmor💙,%20How%20do%20i%20go%20about%20it" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center hover:bg-green-500 hover:text-white transition-all">
                  <MessageCircle className="h-5 w-5" />
                </a>
                <a href="https://t.me/Coachmide73" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all">
                  <MessageCircle className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-500 hover:text-white transition-all">
                  <Camera className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-100 mt-12 pt-8 text-center">
            <p className="text-gray-600">
              © 2025 Mi Armor. All rights reserved. Built with ❤️ for meaningful connections.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;