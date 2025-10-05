"use client";

// components/Navbar.tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 300, damping: 24 }
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white shadow-lg py-3 backdrop-blur-sm bg-opacity-95'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo with OMNIVERRA GROUPS branding */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-shrink-0 flex items-center space-x-3"
          >
            <motion.div 
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="relative"
            >
              <img 
                src="https://z-cdn-media.chatglm.cn/files/77c06728-ba13-451b-8661-b827de175616_WhatsApp%20Image%202025-09-24%20at%202.36.04%20PM.jpeg?auth_key=1790249557-1ada45b124fc49d090eafe53cd367f5a-0-7535e5b82ac1486ea9a49f10a8c4a02c" 
                alt="OMNIVERRA GROUPS Logo" 
                className="h-12 w-12 md:h-14 md:w-14 rounded-lg shadow-md"
              />
              <motion.div 
                className="absolute inset-0 rounded-lg border-2 border-yellow-400 opacity-70"
                animate={{ 
                  boxShadow: [
                    "0 0 0px rgba(250, 204, 21, 0.5)",
                    "0 0 10px rgba(250, 204, 21, 0.8)",
                    "0 0 0px rgba(250, 204, 21, 0.5)"
                  ]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold text-blue-900">OMNIVERRA</span>
              <div className="flex items-center">
                <div className="h-px w-4 bg-yellow-500 mr-1"></div>
                <div className="h-1 w-1 rounded-full bg-yellow-500"></div>
                <div className="h-px w-4 bg-yellow-500 ml-1"></div>
                <span className="text-sm md:text-base font-medium text-blue-700 ml-2">GROUPS</span>
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="hidden md:block"
          >
            <div className="ml-10 flex items-center space-x-8">
              {navLinks.map((link) => (
                <motion.div
                  key={link.name}
                  variants={itemVariants}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href={link.href}
                    className={`relative px-1 py-2 font-medium transition-colors duration-300 ${
                      pathname === link.href
                        ? 'text-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {link.name}
                    <motion.span
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-indigo-500"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: pathname === link.href ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden md:flex items-center space-x-4"
          >
            <motion.button
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "#f3f4f6"
              }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 text-gray-700 font-medium rounded-lg transition-all duration-300"
            >
              Sign In
            </motion.button>
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 15px -3px rgba(59, 130, 246, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-gradient-to-r from-blue-700 to-indigo-600 text-white font-medium rounded-lg shadow-md transition-all duration-300"
            >
              List Property
            </motion.button>
          </motion.div>

          {/* Mobile menu button */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="md:hidden"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <motion.path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                ) : (
                  <motion.path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: mobileMenuOpen ? 'auto' : 0,
          opacity: mobileMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="md:hidden overflow-hidden bg-white shadow-xl rounded-b-xl"
      >
        <div className="px-2 pt-4 pb-6 space-y-2 sm:px-3">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.name}
              initial={{ x: -20, opacity: 0 }}
              animate={{ 
                x: mobileMenuOpen ? 0 : -20, 
                opacity: mobileMenuOpen ? 1 : 0 
              }}
              transition={{ delay: mobileMenuOpen ? index * 0.1 + 0.1 : 0 }}
            >
              <Link
                href={link.href}
                className={`block px-4 py-3 rounded-lg text-base font-medium ${
                  pathname === link.href
                    ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: mobileMenuOpen ? 1 : 0 }}
            transition={{ delay: mobileMenuOpen ? 0.6 : 0 }}
            className="pt-4 pb-2 border-t border-gray-200"
          >
            <div className="flex flex-col space-y-3 px-4">
              <button className="px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-300 text-left">
                Sign In
              </button>
              <button className="px-4 py-3 bg-gradient-to-r from-blue-700 to-indigo-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
                List Property
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.nav>
  );
}

export default Navbar;