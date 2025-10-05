"use client";

import { useState, useEffect, useRef } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  User, 
  MessageSquare, 
  Calendar,
  Award,
  CheckCircle,
  ArrowRight,
  Globe,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Star
} from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  propertyType: string;
  budget: string;
  message: string;
}

interface ContactMethod {
  icon: any;
  title: string;
  subtitle: string;
  value: string;
  link: string;
  color: string;
}

const ContactPage = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    propertyType: '',
    budget: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string>('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const contactMethods: ContactMethod[] = [
    {
      icon: Phone,
      title: "Call Us",
      subtitle: "Mon-Fri 9AM-6PM",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Mail,
      title: "Email Us",
      subtitle: "24/7 Support",
      value: "info@omniverragroups.com",
      link: "mailto:info@omniverragroups.com",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: MapPin,
      title: "Visit Office",
      subtitle: "Manhattan Location",
      value: "123 Real Estate Blvd, NYC",
      link: "https://maps.google.com",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Calendar,
      title: "Schedule Meeting",
      subtitle: "Book Consultation",
      value: "Free 30-min Session",
      link: "#schedule",
      color: "from-orange-500 to-red-500"
    }
  ];

  const propertyTypes = [
    "Residential Home",
    "Luxury Penthouse", 
    "Commercial Property",
    "Investment Property",
    "Vacation Home",
    "Land/Plot"
  ];

  const budgetRanges = [
    "Under $500K",
    "$500K - $1M", 
    "$1M - $2.5M",
    "$2.5M - $5M",
    "$5M - $10M",
    "Above $10M"
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", color: "hover:text-blue-500" },
    { icon: Twitter, href: "#", color: "hover:text-sky-400" },
    { icon: Linkedin, href: "#", color: "hover:text-blue-600" },
    { icon: Instagram, href: "#", color: "hover:text-pink-500" }
  ];

  const officeHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "10:00 AM - 4:00 PM" },
    { day: "Sunday", hours: "By Appointment" }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        propertyType: '',
        budget: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 2000);
  };

  const inputVariants = {
    focused: { 
      scale: 1.02, 
      borderColor: "#ffd700",
      boxShadow: "0 0 20px rgba(255, 215, 0, 0.3)",
      transition: { duration: 0.3 }
    },
    unfocused: { 
      scale: 1, 
      borderColor: "rgba(255, 255, 255, 0.2)",
      boxShadow: "0 0 0px transparent",
      transition: { duration: 0.3 }
    }
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Parallax Background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
          }}
        />
        
        {/* Animated Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.2}s`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`
            }}
          />
        ))}
        
        {/* Geometric Elements */}
        <div className="absolute top-20 right-20 w-40 h-40 border border-gold/20 rotate-45 animate-pulse" />
        <div className="absolute bottom-20 left-10 w-32 h-32 border border-gold/20 rotate-12" 
             style={{ animation: 'float 4s ease-in-out infinite' }} />
      </div>

      {/* Header Section */}
      <div className="relative z-20 pt-20 pb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className={`text-center transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8">
              <Award className="w-5 h-5 mr-2 text-gold" />
              <span className="text-sm font-medium text-white">Get In Touch With Our Experts</span>
            </div>
            
            <h1 
              className="text-5xl md:text-7xl font-bold text-white mb-6"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #e5e5e5 50%, #ffd700 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: isVisible ? 'slideInUp 1s ease-out' : ''
              }}
            >
              Contact Us
            </h1>
            
            <p 
              className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
              style={{
                animation: isVisible ? 'fadeInUp 1s ease-out 0.3s both' : ''
              }}
            >
              Ready to find your dream property? Let's start a conversation about your real estate goals.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div 
                  ref={formRef}
                  className="bg-gradient-to-br from-slate-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl"
                  style={{
                    animation: isVisible ? 'slideInLeft 1s ease-out 0.5s both' : ''
                  }}
                >
                  <div className="mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                      Let's Find Your <span className="text-gold">Perfect Property</span>
                    </h2>
                    <p className="text-gray-300 text-lg">
                      Fill out the form below and our expert team will get back to you within 24 hours.
                    </p>
                  </div>

                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-6 animate-pulse">
                        <CheckCircle className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">Thank You!</h3>
                      <p className="text-gray-300">
                        Your message has been sent successfully. We'll get back to you soon!
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name Field */}
                        <div className="group">
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Full Name *
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              onFocus={() => setFocusedField('name')}
                              onBlur={() => setFocusedField('')}
                              className="w-full pl-12 pr-4 py-4 bg-black/50 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold transition-all duration-300 backdrop-blur-sm"
                              placeholder="Enter your full name"
                              required
                              style={focusedField === 'name' ? inputVariants.focused : inputVariants.unfocused}
                            />
                          </div>
                        </div>

                        {/* Email Field */}
                        <div className="group">
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address *
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              onFocus={() => setFocusedField('email')}
                              onBlur={() => setFocusedField('')}
                              className="w-full pl-12 pr-4 py-4 bg-black/50 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold transition-all duration-300 backdrop-blur-sm"
                              placeholder="Enter your email"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Phone Field */}
                        <div className="group">
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Phone Number
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              onFocus={() => setFocusedField('phone')}
                              onBlur={() => setFocusedField('')}
                              className="w-full pl-12 pr-4 py-4 bg-black/50 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold transition-all duration-300 backdrop-blur-sm"
                              placeholder="Enter your phone number"
                            />
                          </div>
                        </div>

                        {/* Property Type */}
                        <div className="group">
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Property Type
                          </label>
                          <select
                            name="propertyType"
                            value={formData.propertyType}
                            onChange={handleInputChange}
                            onFocus={() => setFocusedField('propertyType')}
                            onBlur={() => setFocusedField('')}
                            className="w-full px-4 py-4 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold transition-all duration-300 backdrop-blur-sm"
                          >
                            <option value="">Select property type</option>
                            {propertyTypes.map((type, index) => (
                              <option key={index} value={type} className="bg-black">
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Budget Range */}
                      <div className="group">
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Budget Range
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField('budget')}
                          onBlur={() => setFocusedField('')}
                          className="w-full px-4 py-4 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold transition-all duration-300 backdrop-blur-sm"
                        >
                          <option value="">Select your budget range</option>
                          {budgetRanges.map((range, index) => (
                            <option key={index} value={range} className="bg-black">
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Message Field */}
                      <div className="group">
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Message *
                        </label>
                        <div className="relative">
                          <MessageSquare className="absolute left-3 top-4 text-gray-400 w-5 h-5" />
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            onFocus={() => setFocusedField('message')}
                            onBlur={() => setFocusedField('')}
                            rows={5}
                            className="w-full pl-12 pr-4 py-4 bg-black/50 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold transition-all duration-300 backdrop-blur-sm resize-none"
                            placeholder="Tell us about your requirements..."
                            required
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <div className="pt-4">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="group relative w-full md:w-auto px-12 py-4 bg-gradient-to-r from-gold to-yellow-500 text-black font-bold rounded-xl shadow-2xl text-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-gold/50 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                          <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                          <span className="relative flex items-center justify-center">
                            {isSubmitting ? (
                              <>
                                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin mr-2" />
                                Sending...
                              </>
                            ) : (
                              <>
                                <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                                Send Message
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                              </>
                            )}
                          </span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* Contact Information */}
              <div className="lg:col-span-1">
                <div className="space-y-8">
                  
                  {/* Contact Methods */}
                  <div 
                    className="bg-gradient-to-br from-slate-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl"
                    style={{
                      animation: isVisible ? 'slideInRight 1s ease-out 0.7s both' : ''
                    }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>
                    <div className="space-y-6">
                      {contactMethods.map((method, index) => (
                        <a
                          key={index}
                          href={method.link}
                          className="group flex items-start space-x-4 p-4 rounded-xl hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
                          style={{
                            animation: `fadeInUp 0.8s ease-out ${0.8 + index * 0.1}s both`
                          }}
                        >
                          <div className={`p-3 rounded-lg bg-gradient-to-r ${method.color} group-hover:scale-110 transition-transform duration-300`}>
                            <method.icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="text-white font-semibold group-hover:text-gold transition-colors duration-300">
                              {method.title}
                            </h4>
                            <p className="text-gray-400 text-sm mb-1">{method.subtitle}</p>
                            <p className="text-gray-300">{method.value}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Office Hours */}
                  <div 
                    className="bg-gradient-to-br from-slate-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl"
                    style={{
                      animation: isVisible ? 'slideInRight 1s ease-out 0.9s both' : ''
                    }}
                  >
                    <div className="flex items-center mb-6">
                      <Clock className="w-6 h-6 text-gold mr-3" />
                      <h3 className="text-2xl font-bold text-white">Office Hours</h3>
                    </div>
                    <div className="space-y-4">
                      {officeHours.map((schedule, index) => (
                        <div key={index} className="flex justify-between items-center py-2 border-b border-white/10 last:border-b-0">
                          <span className="text-gray-300">{schedule.day}</span>
                          <span className="text-white font-medium">{schedule.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Social Media */}
                  <div 
                    className="bg-gradient-to-br from-slate-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl"
                    style={{
                      animation: isVisible ? 'slideInRight 1s ease-out 1.1s both' : ''
                    }}
                  >
                    <div className="flex items-center mb-6">
                      <Globe className="w-6 h-6 text-gold mr-3" />
                      <h3 className="text-2xl font-bold text-white">Follow Us</h3>
                    </div>
                    <div className="flex space-x-4">
                      {socialLinks.map((social, index) => (
                        <a
                          key={index}
                          href={social.href}
                          className={`p-3 bg-white/10 rounded-lg ${social.color} transition-all duration-300 hover:scale-110 hover:bg-white/20 group`}
                        >
                          <social.icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                        </a>
                      ))}
                    </div>
                    <p className="text-gray-400 text-sm mt-4">
                      Stay updated with our latest properties and market insights.
                    </p>
                  </div>

                  {/* Quick Stats */}
                  <div 
                    className="bg-gradient-to-br from-slate-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl"
                    style={{
                      animation: isVisible ? 'slideInRight 1s ease-out 1.3s both' : ''
                    }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-6">Why Choose Us?</h3>
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <Star className="w-5 h-5 text-gold mr-3 fill-current" />
                        <span className="text-gray-300">4.9/5 Client Satisfaction</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                        <span className="text-gray-300">500+ Properties Sold</span>
                      </div>
                      <div className="flex items-center">
                        <Award className="w-5 h-5 text-gold mr-3" />
                        <span className="text-gray-300">25+ Industry Awards</span>
                      </div>
                    </div>
                  </div>
                </div>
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
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-15px) rotate(12deg); }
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
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #ffd700, #ffed4e);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #ffed4e, #ffd700);
        }
      `}</style>
    </div>
  );
};

export default ContactPage;