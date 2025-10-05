"use client";

// pages/properties.tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  MapPin, 
  Bath, 
  Bed, 
  Square, 
  Heart, 
  Share, 
  Star,
  ChevronDown,
  Grid,
  List
} from 'lucide-react';

const PropertiesPage = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [filters, setFilters] = useState({
    location: '',
    propertyType: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // Sample properties data
  const allProperties = [
    {
      id: 1,
      title: "Luxury Downtown Penthouse",
      location: "Manhattan, New York",
      price: 4250000,
      bedrooms: 3,
      bathrooms: 2.5,
      area: 3200,
      type: "Apartment",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: true,
      rating: 4.8
    },
    {
      id: 2,
      title: "Modern Waterfront Villa",
      location: "Miami Beach, Florida",
      price: 6800000,
      bedrooms: 5,
      bathrooms: 4.5,
      area: 5200,
      type: "Villa",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: true,
      rating: 4.9
    },
    {
      id: 3,
      title: "Contemporary Hillside Estate",
      location: "Beverly Hills, California",
      price: 12500000,
      bedrooms: 7,
      bathrooms: 6,
      area: 8500,
      type: "Estate",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: true,
      rating: 5.0
    },
    {
      id: 4,
      title: "Urban Chic Loft",
      location: "Brooklyn, New York",
      price: 2150000,
      bedrooms: 2,
      bathrooms: 2,
      area: 1800,
      type: "Loft",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      rating: 4.5
    },
    {
      id: 5,
      title: "Seaside Retreat",
      location: "Malibu, California",
      price: 8750000,
      bedrooms: 4,
      bathrooms: 3.5,
      area: 4200,
      type: "House",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      rating: 4.7
    },
    {
      id: 6,
      title: "Historic Townhouse",
      location: "Boston, Massachusetts",
      price: 3950000,
      bedrooms: 4,
      bathrooms: 3,
      area: 3500,
      type: "Townhouse",
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      rating: 4.6
    },
    {
      id: 7,
      title: "Mountain View Cabin",
      location: "Aspen, Colorado",
      price: 5200000,
      bedrooms: 3,
      bathrooms: 2.5,
      area: 2800,
      type: "Cabin",
      image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      rating: 4.9
    },
    {
      id: 8,
      title: "Lakeside Mansion",
      location: "Lake Tahoe, Nevada",
      price: 9800000,
      bedrooms: 6,
      bathrooms: 5,
      area: 7200,
      type: "Mansion",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: true,
      rating: 4.8
    }
  ];

  // Apply filters
  useEffect(() => {
    let result = [...allProperties];
    
    if (filters.location) {
      result = result.filter(property => 
        property.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    
    if (filters.propertyType) {
      result = result.filter(property => 
        property.type.toLowerCase().includes(filters.propertyType.toLowerCase())
      );
    }
    
    if (filters.minPrice) {
      result = result.filter(property => property.price >= parseInt(filters.minPrice));
    }
    
    if (filters.maxPrice) {
      result = result.filter(property => property.price <= parseInt(filters.maxPrice));
    }
    
    if (filters.bedrooms) {
      result = result.filter(property => property.bedrooms >= parseInt(filters.bedrooms));
    }
    
    if (filters.bathrooms) {
      result = result.filter(property => property.bathrooms >= parseFloat(filters.bathrooms));
    }
    
    setFilteredProperties(result);
  }, [filters]);

  // Initialize filtered properties
  useEffect(() => {
    setFilteredProperties(allProperties);
  }, []);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      location: '',
      propertyType: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: ''
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Properties" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/90"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Exclusive Properties</h1>
            <p className="text-xl text-gray-300 max-w-3xl">
              Discover our curated collection of luxury properties in prime locations worldwide.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filters */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div className="w-full md:w-1/2">
              <div className="relative">
                <input
                  type="text"
                  name="location"
                  placeholder="Search by location..."
                  className="w-full px-4 py-3 pl-12 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                  value={filters.location}
                  onChange={handleFilterChange}
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center px-4 py-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors duration-300"
              >
                <Filter className="mr-2" size={18} />
                Filters
                <ChevronDown className={`ml-2 transition-transform duration-300 ${showFilters ? 'rotate-180' : ''}`} size={18} />
              </button>
              
              <div className="flex bg-gray-900 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-gray-800' : ''}`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-gray-800' : ''}`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>
          
          {/* Filter Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-900 rounded-xl p-6 mb-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Property Type</label>
                  <select
                    name="propertyType"
                    className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                    value={filters.propertyType}
                    onChange={handleFilterChange}
                  >
                    <option value="">All Types</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="villa">Villa</option>
                    <option value="condo">Condo</option>
                    <option value="townhouse">Townhouse</option>
                    <option value="loft">Loft</option>
                    <option value="cabin">Cabin</option>
                    <option value="estate">Estate</option>
                    <option value="mansion">Mansion</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Min Price</label>
                  <input
                    type="number"
                    name="minPrice"
                    placeholder="Min Price"
                    className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                    value={filters.minPrice}
                    onChange={handleFilterChange}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Max Price</label>
                  <input
                    type="number"
                    name="maxPrice"
                    placeholder="Max Price"
                    className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                    value={filters.maxPrice}
                    onChange={handleFilterChange}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Bedrooms</label>
                  <select
                    name="bedrooms"
                    className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                    value={filters.bedrooms}
                    onChange={handleFilterChange}
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Bathrooms</label>
                  <select
                    name="bathrooms"
                    className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                    value={filters.bathrooms}
                    onChange={handleFilterChange}
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="1.5">1.5+</option>
                    <option value="2">2+</option>
                    <option value="2.5">2.5+</option>
                    <option value="3">3+</option>
                    <option value="3.5">3.5+</option>
                    <option value="4">4+</option>
                    <option value="4.5">4.5+</option>
                    <option value="5">5+</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end mt-6">
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300"
                >
                  Clear Filters
                </button>
              </div>
            </motion.div>
          )}
          
          {/* Results Count */}
          <div className="flex justify-between items-center">
            <p className="text-gray-400">
              Showing <span className="text-white font-medium">{filteredProperties.length}</span> properties
            </p>
          </div>
        </div>

        {/* Properties Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl border border-gray-800"
              >
                <div className="relative">
                  <img 
                    src={property.image} 
                    alt={property.title} 
                    className="w-full h-64 object-cover"
                  />
                  {property.featured && (
                    <div className="absolute top-4 left-4 bg-white text-black px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  )}
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button className="w-10 h-10 rounded-full bg-black bg-opacity-50 flex items-center justify-center text-white hover:bg-opacity-70 transition-all duration-300">
                      <Heart size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-black bg-opacity-50 flex items-center justify-center text-white hover:bg-opacity-70 transition-all duration-300">
                      <Share size={18} />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center bg-black bg-opacity-70 px-3 py-1 rounded-full">
                    <Star size={16} className="text-yellow-400 fill-current mr-1" />
                    <span className="text-white text-sm">{property.rating}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-gray-400 mb-2">
                    <MapPin className="mr-2" size={16} />
                    <span className="text-sm">{property.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{property.title}</h3>
                  <div className="flex items-center mb-4">
                    <div className="flex items-center mr-4">
                      <Bed className="mr-1 text-gray-400" size={16} />
                      <span className="text-gray-400 text-sm">{property.bedrooms}</span>
                    </div>
                    <div className="flex items-center mr-4">
                      <Bath className="mr-1 text-gray-400" size={16} />
                      <span className="text-gray-400 text-sm">{property.bathrooms}</span>
                    </div>
                    <div className="flex items-center">
                      <Square className="mr-1 text-gray-400" size={16} />
                      <span className="text-gray-400 text-sm">{property.area} sq ft</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-2xl font-bold text-white">{formatPrice(property.price)}</p>
                    <button className="px-4 py-2 bg-white text-black font-medium rounded-lg text-sm hover:bg-gray-200 transition-colors duration-300">
                      View Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl border border-gray-800"
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img 
                      src={property.image} 
                      alt={property.title} 
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center text-gray-400 mb-2">
                        <MapPin className="mr-2" size={16} />
                        <span className="text-sm">{property.location}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3">{property.title}</h3>
                      <div className="flex items-center mb-4">
                        <div className="flex items-center mr-6">
                          <Bed className="mr-2 text-gray-400" size={18} />
                          <span className="text-gray-400">{property.bedrooms} Beds</span>
                        </div>
                        <div className="flex items-center mr-6">
                          <Bath className="mr-2 text-gray-400" size={18} />
                          <span className="text-gray-400">{property.bathrooms} Baths</span>
                        </div>
                        <div className="flex items-center">
                          <Square className="mr-2 text-gray-400" size={18} />
                          <span className="text-gray-400">{property.area} sq ft</span>
                        </div>
                      </div>
                      <p className="text-gray-400 mb-6">
                        {property.title} is a stunning {property.type.toLowerCase()} located in {property.location.split(',')[0]}. 
                        This property offers {property.bedrooms} spacious bedrooms and {property.bathrooms} modern bathrooms.
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-3xl font-bold text-white mb-1">{formatPrice(property.price)}</p>
                        <div className="flex items-center">
                          <Star size={16} className="text-yellow-400 fill-current mr-1" />
                          <span className="text-gray-400 text-sm">{property.rating} Rating</span>
                        </div>
                      </div>
                      <div className="flex space-x-3">
                        <button className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-gray-700 transition-all duration-300">
                          <Heart size={18} />
                        </button>
                        <button className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-gray-700 transition-all duration-300">
                          <Share size={18} />
                        </button>
                        <button className="px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-gray-200 transition-colors duration-300">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredProperties.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-2xl font-bold text-white mb-4">No properties found</h3>
            <p className="text-gray-400 mb-6">Try adjusting your filters to find what you're looking for.</p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-gray-200 transition-colors duration-300"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Load More */}
        {filteredProperties.length > 0 && (
          <div className="text-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-black font-bold rounded-lg shadow-lg hover:bg-gray-200 transition-all duration-300"
            >
              Load More Properties
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertiesPage;