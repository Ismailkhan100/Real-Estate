"use client";

// pages/services.tsx
import { motion } from 'framer-motion';
import { 
  Home, 
  Building, 
  TrendingUp, 
  DollarSign, 
  Users, 
  FileText, 
  Shield, 
  Key,
  ChevronRight,
  CheckCircle
} from 'lucide-react';

const ServicesPage = () => {
  // Services data
  const services = [
    {
      id: 1,
      title: "Property Management",
      description: "Comprehensive management solutions for your real estate investments, maximizing returns while minimizing hassle.",
      icon: Building,
      features: [
        "Tenant screening and placement",
        "Rent collection and financial reporting",
        "Property maintenance and repairs",
        "Legal compliance and eviction assistance"
      ],
      color: "from-blue-500 to-indigo-600"
    },
    {
      id: 2,
      title: "Investment Consulting",
      description: "Expert guidance to help you make informed real estate investment decisions and build a profitable portfolio.",
      icon: TrendingUp,
      features: [
        "Market analysis and trend forecasting",
        "Investment strategy development",
        "Risk assessment and mitigation",
        "Portfolio diversification planning"
      ],
      color: "from-purple-500 to-pink-600"
    },
    {
      id: 3,
      title: "Home Valuation",
      description: "Accurate property valuation services using advanced analytics and market expertise to determine fair market value.",
      icon: DollarSign,
      features: [
        "Comparative market analysis",
        "Automated valuation models",
        "Appraisal coordination",
        "Value optimization strategies"
      ],
      color: "from-green-500 to-teal-600"
    },
    {
      id: 4,
      title: "Luxury Rentals",
      description: "Exclusive rental services for high-end properties, connecting discerning tenants with premium living spaces.",
      icon: Home,
      features: [
        "Luxury property marketing",
        "High-net-worth tenant placement",
        "White-glove concierge services",
        "Premium lease negotiations"
      ],
      color: "from-yellow-500 to-orange-600"
    },
    {
      id: 5,
      title: "Real Estate Brokerage",
      description: "Full-service brokerage for buying, selling, and leasing properties with expert negotiation and market knowledge.",
      icon: Key,
      features: [
        "Buyer and seller representation",
        "Market analysis and pricing strategy",
        "Professional negotiation",
        "Transaction management"
      ],
      color: "from-red-500 to-rose-600"
    },
    {
      id: 6,
      title: "Property Development",
      description: "End-to-end development services from land acquisition to project completion, creating exceptional real estate assets.",
      icon: Building,
      features: [
        "Site selection and acquisition",
        "Design and planning coordination",
        "Construction management",
        "Project marketing and sales"
      ],
      color: "from-cyan-500 to-blue-600"
    }
  ];

  // Process steps
  const processSteps = [
    {
      step: 1,
      title: "Consultation",
      description: "We begin with a thorough consultation to understand your specific needs and goals."
    },
    {
      step: 2,
      title: "Strategy",
      description: "Our experts develop a tailored strategy based on market analysis and your objectives."
    },
    {
      step: 3,
      title: "Execution",
      description: "We implement the strategy with precision, keeping you informed at every stage."
    },
    {
      step: 4,
      title: "Results",
      description: "We deliver exceptional results that exceed your expectations and drive success."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560518883-ce09059cfda0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Services" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/90"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Premium Services</h1>
            <p className="text-xl text-gray-300">
              OMNIVERRA GROUPS offers comprehensive real estate solutions tailored to meet your unique needs and exceed your expectations.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Services Overview */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Real Estate Solutions</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Our expert team provides a full spectrum of services designed to maximize your real estate investments and simplify your property journey.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800"
            >
              <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
              <div className="p-8">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6`}>
                  <service.icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle size={18} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center text-white font-medium group"
                >
                  Learn More
                  <ChevronRight 
                    size={18} 
                    className="ml-2 transition-transform duration-300 group-hover:translate-x-1" 
                  />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Proven Process</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We follow a structured approach to ensure exceptional results and client satisfaction at every step.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-gray-800 flex items-center justify-center mx-auto">
                    <span className="text-3xl font-bold">{step.step}</span>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-full w-full h-1 bg-gray-700 -translate-y-1/2"></div>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-gray-900 to-black rounded-3xl p-12 border border-gray-800 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-grid-white/[0.05] bg-[length:40px_40px]"></div>
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
              <p className="text-xl text-gray-300 mb-10">
                Contact our team today to discuss your real estate needs and discover how OMNIVERRA GROUPS can help you achieve your goals.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-black font-bold rounded-lg shadow-lg text-lg"
                >
                  Schedule a Consultation
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg text-lg"
                >
                  Learn More
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose OMNIVERRA GROUPS</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We deliver exceptional value through our expertise, integrity, and commitment to client success.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Team",
                description: "Our professionals bring decades of combined experience in all aspects of real estate.",
                icon: Users
              },
              {
                title: "Proven Results",
                description: "We have a track record of delivering exceptional outcomes for our clients.",
                icon: CheckCircle
              },
              {
                title: "Personalized Service",
                description: "Every client receives customized solutions tailored to their unique needs.",
                icon: Shield
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-black rounded-2xl p-8 border border-gray-800 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-6">
                  <benefit.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;