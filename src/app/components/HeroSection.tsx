"use client";

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, MapPin, Bath, Bed, Play, Award, Users, Home, Target, Globe, Heart, Lightbulb, CheckCircle, } from 'lucide-react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Featured properties data
  const featuredProperties = [
    {
      id: 1,
      title: "Luxury Downtown Penthouse",
      location: "Manhattan, New York",
      price: "$4,250,000",
      bedrooms: 3,
      bathrooms: 2.5,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      type: "Penthouse"
    },
    {
      id: 2,
      title: "Modern Waterfront Villa",
      location: "Miami Beach, Florida",
      price: "$6,800,000",
      bedrooms: 5,
      bathrooms: 4.5,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      type: "Villa"
    },
    {
      id: 3,
      title: "Contemporary Hillside Estate",
      location: "Beverly Hills, California",
      price: "$12,500,000",
      bedrooms: 7,
      bathrooms: 6,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      type: "Estate"
    },
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "First-time Homebuyer",
      content: "OMNIVERRA GROUPS made my home buying experience seamless. Their attention to detail and professional guidance helped me find my dream home.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "Property Investor",
      content: "I've worked with several real estate agencies, but none compare to the expertise and market knowledge of OMNIVERRA GROUPS. Highly recommended!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Emily Chen",
      role: "Luxury Home Seller",
      content: "They sold my property in just two weeks at 15% above asking price. Their marketing strategy is unmatched in the industry.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
  ];

  // Our Journey timeline
  const timelineEvents = [
    {
      year: "2008",
      title: "Foundation",
      description: "OMNIVERRA GROUPS was founded with a vision to revolutionize the real estate industry."
    },
    {
      year: "2012",
      title: "Expansion",
      description: "Expanded operations to three major cities, establishing a strong market presence."
    },
    {
      year: "2016",
      title: "Innovation",
      description: "Launched proprietary technology platform to enhance client experience and efficiency."
    },
    {
      year: "2020",
      title: "Global Reach",
      description: "Expanded internationally, offering services in premium markets across the globe."
    },
    {
      year: "2023",
      title: "Excellence",
      description: "Recognized as the top luxury real estate agency with record-breaking sales."
    }
  ];

  // Core Values
  const values = [
    {
      id: 1,
      title: "Integrity",
      description: "We conduct business with honesty, transparency, and ethical principles in all our dealings.",
      icon: Heart
    },
    {
      id: 2,
      title: "Excellence",
      description: "We strive for the highest standards in every aspect of our services and operations.",
      icon: Award
    },
    {
      id: 3,
      title: "Innovation",
      description: "We embrace new technologies and creative solutions to stay ahead in the real estate market.",
      icon: Lightbulb
    },
    {
      id: 4,
      title: "Client Focus",
      description: "Our clients' success is our success. We prioritize their needs and goals above all else.",
      icon: Users
    }
  ];

  const stats = [
    { icon: Home, value: "500+", label: "Properties Sold" },
    { icon: Users, value: "1000+", label: "Happy Clients" },
    { icon: Award, value: "25+", label: "Awards Won" },
];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === featuredProperties.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [featuredProperties.length]);

  const handleMouseMove = (e: { clientX: any; clientY: any; }) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === featuredProperties.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? featuredProperties.length - 1 : prev - 1));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <div 
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-black to-slate-800"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Parallax Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-700"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
            transform: `scale(1.05) translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
          }}
        />
        
        {/* Dynamic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-slate-900/70 to-black/90" />
        
        {/* Animated Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.1}s`,
                animation: `twinkle ${2 + Math.random() * 3}s infinite`
              }}
            />
          ))}
        </div>
        
        {/* Geometric Patterns */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-white/10 rotate-45 animate-pulse" />
        <div className="absolute bottom-40 left-10 w-24 h-24 border border-white/10 rotate-12" 
             style={{ animation: 'float 4s ease-in-out infinite' }} />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 min-h-screen flex flex-col justify-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div 
            className={`max-w-5xl mx-auto text-center transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Brand Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8">
              <Award className="w-4 h-4 mr-2 text-gold" />
              <span className="text-sm font-medium text-white">Award-Winning Real Estate Excellence</span>
            </div>

            {/* Main Headline */}
            <div className="overflow-hidden mb-8">
              <h1 
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight"
                style={{
                  animation: isVisible ? 'slideInUp 1s ease-out' : '',
                  background: 'linear-gradient(135deg, #ffffff 0%, #e5e5e5 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Discover Your{" "}
                <span 
                  className="relative inline-block"
                  style={{
                    background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Dream Property
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p 
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
              style={{
                animation: isVisible ? 'fadeInUp 1s ease-out 0.3s both' : ''
              }}
            >
              OMNIVERRA GROUPS offers exclusive luxury properties tailored to your unique lifestyle and investment goals. Experience unparalleled service and expertise.
            </p>

            {/* Stats Bar */}
            <div 
              className="flex flex-wrap justify-center gap-8 mb-12"
              style={{
                animation: isVisible ? 'fadeInUp 1s ease-out 0.5s both' : ''
              }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="w-6 h-6 text-gold mr-2 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-3xl font-bold text-white">{stat.value}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row justify-center gap-6"
              style={{
                animation: isVisible ? 'fadeInUp 1s ease-out 0.7s both' : ''
              }}
            >
              <button className="group relative px-8 py-4 bg-gradient-to-r from-gold to-yellow-500 text-black font-bold rounded-lg shadow-2xl text-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-gold/50">
                <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <span className="relative flex items-center">
                  <Home className="w-5 h-5 mr-2" />
                  Explore Properties
                </span>
              </button>
              
              <button className="group relative px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-lg text-lg backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:scale-105">
                <span className="flex items-center">
                  <Play className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                  Schedule Consultation
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          style={{ animation: 'fadeIn 1s ease-out 2s both' }}
        >
          <div className="flex flex-col items-center group cursor-pointer">
            <span className="text-white text-sm mb-3 opacity-80 group-hover:opacity-100 transition-opacity">Explore More</span>
            <div className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center p-1 group-hover:border-gold transition-colors duration-300">
              <div 
                className="w-2 h-2 bg-white rounded-full"
                style={{ animation: 'scroll 2s infinite' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Properties Section */}
      <div className="relative z-20 bg-gradient-to-b from-transparent via-black/50 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 mb-6">
                <span className="text-sm font-medium text-gold">Premium Collection</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Featured Properties</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-gold to-yellow-500 mx-auto rounded-full" />
            </div>

            {/* Property Slider */}
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <div 
                  className="flex transition-all duration-1000 ease-in-out" 
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {featuredProperties.map((property, index) => (
                    <div key={property.id} className="w-full flex-shrink-0 px-4">
                      <div className="bg-gradient-to-br from-slate-900/90 to-black/90 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500 group">
                        <div className="lg:flex">
                          {/* Property Image */}
                          <div className="lg:w-3/5 relative overflow-hidden">
                            <img 
                              src={property.image} 
                              alt={property.title} 
                              className="w-full h-64 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute top-4 left-4">
                              <span className="px-3 py-1 bg-gold text-black text-sm font-medium rounded-full">
                                {property.type}
                              </span>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          </div>
                          
                          {/* Property Details */}
                          <div className="lg:w-2/5 p-8 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center text-gray-300 mb-3">
                                <MapPin className="mr-2 text-gold" size={18} />
                                <span className="text-sm">{property.location}</span>
                              </div>
                              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-6 group-hover:text-gold transition-colors duration-300">
                                {property.title}
                              </h3>
                              
                              {/* Property Features */}
                              <div className="flex items-center mb-8 space-x-6">
                                <div className="flex items-center">
                                  <Bed className="mr-2 text-gray-400" size={18} />
                                  <span className="text-gray-300">{property.bedrooms} Beds</span>
                                </div>
                                <div className="flex items-center">
                                  <Bath className="mr-2 text-gray-400" size={18} />
                                  <span className="text-gray-300">{property.bathrooms} Baths</span>
                                </div>
                              </div>
                              
                              {/* Price */}
                              <div className="mb-8">
                                <p className="text-4xl font-bold text-white mb-2">{property.price}</p>
                                <p className="text-gray-400 text-sm">Competitive Market Price</p>
                              </div>
                            </div>
                            
                            {/* CTA Button */}
                            <button className="group/btn relative px-6 py-3 bg-gradient-to-r from-gold to-yellow-500 text-black font-medium rounded-lg self-start overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                              <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left" />
                              <span className="relative flex items-center">
                                View Details
                                <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 backdrop-blur-md text-white p-4 rounded-full hover:bg-black/80 hover:scale-110 transition-all duration-300 border border-white/20"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 backdrop-blur-md text-white p-4 rounded-full hover:bg-black/80 hover:scale-110 transition-all duration-300 border border-white/20"
              >
                <ChevronRight size={24} />
              </button>

              {/* Slide Indicators */}
              <div className="flex justify-center mt-8 space-x-3">
                {featuredProperties.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-12 h-1 rounded-full transition-all duration-300 ${
                      currentSlide === index 
                        ? 'bg-gradient-to-r from-gold to-yellow-500 scale-110' 
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Testimonials Section */}
      <div className="relative z-20 bg-gradient-to-b from-black via-slate-900/50 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 mb-6">
                <Star className="w-4 h-4 mr-2 text-gold" />
                <span className="text-sm font-medium text-white">Client Success Stories</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Clients Say</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-gold to-yellow-500 mx-auto rounded-full" />
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="group relative bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-gold/30 transition-all duration-500 hover:transform hover:scale-105"
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${0.2 * index}s both`
                  }}
                >
                  {/* Quote Icon */}
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-lg">"</span>
                  </div>

                  {/* Stars */}
                  <div className="flex mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={20} 
                        className="text-gold fill-current mr-1 transform group-hover:scale-110 transition-transform duration-300"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>

                  {/* Testimonial Content */}
                  <p className="text-gray-300 mb-8 italic leading-relaxed text-lg">
                    "{testimonial.content}"
                  </p>

                  {/* Client Info */}
                  <div className="flex items-center">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4 border-2 border-gold/30 group-hover:border-gold transition-colors duration-300"
                    />
                    <div>
                      <h4 className="text-white font-bold text-lg group-hover:text-gold transition-colors duration-300">
                        {testimonial.name}
                      </h4>
                      <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Our Journey Section */}
      <div className="relative z-20 bg-gradient-to-b from-black via-slate-900/50 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 mb-6">
                <Globe className="w-4 h-4 mr-2 text-gold" />
                <span className="text-sm font-medium text-white">Our Journey</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Milestones of Excellence</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-gold to-yellow-500 mx-auto rounded-full" />
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-gold to-yellow-500"></div>
              
              <div className="space-y-16">
                {timelineEvents.map((event, index) => (
                  <div
                    key={event.year}
                    className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    <div className="w-1/2 pr-8">
                      <div className="bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-gold/30 transition-all duration-500 hover:transform hover:scale-105">
                        <div className="text-2xl font-bold text-gold mb-2">{event.year}</div>
                        <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                        <p className="text-gray-400">{event.description}</p>
                      </div>
                    </div>
                    
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-gold border-4 border-black z-10"></div>
                    
                    <div className="w-1/2 pl-8"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Core Values Section */}
      <div className="relative z-20 bg-gradient-to-b from-black via-slate-900/50 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 mb-6">
                <Heart className="w-4 h-4 mr-2 text-gold" />
                <span className="text-sm font-medium text-white">Our Core Values</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Principles That Guide Us</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-gold to-yellow-500 mx-auto rounded-full" />
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={value.id}
                  className="bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-gold/30 transition-all duration-500 hover:transform hover:scale-105 text-center"
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${0.2 * index}s both`
                  }}
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-gold to-yellow-500 flex items-center justify-center mx-auto mb-6">
                    <value.icon size={28} className="text-black" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Join Our Team Section */}
      <div className="relative z-20 bg-gradient-to-b from-black via-slate-900/50 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/[0.05] bg-[length:40px_40px]"></div>
              <div className="relative z-10 max-w-3xl mx-auto">
                <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
                  <Users className="w-4 h-4 mr-2 text-gold" />
                  <span className="text-sm font-medium text-white">Career Opportunities</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Join Our Team</h2>
                <p className="text-xl text-gray-200 mb-10">
                  We're always looking for talented professionals who share our passion for excellence and innovation in real estate.
                </p>
                <button className="group relative px-8 py-4 bg-gradient-to-r from-gold to-yellow-500 text-black font-bold rounded-lg shadow-2xl text-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-gold/50">
                  <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  <span className="relative flex items-center">
                    View Open Positions
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scroll {
          0%, 20% { transform: translateY(0); }
          50% { transform: translateY(12px); }
          80%, 100% { transform: translateY(0); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.8; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-10px) rotate(12deg); }
        }
        
        .text-gold {
          color: #ffd700;
        }
        
        .bg-gold {
          background-color: #ffd700;
        }
        
        .border-gold {
          border-color: #ffd700;
        }
        
        .shadow-gold\\/50 {
          box-shadow: 0 25px 50px -12px rgba(255, 215, 0, 0.5);
        }
      `}</style>
    </div>
  );
};

export default HeroSection;