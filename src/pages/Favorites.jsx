import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  Search, 
  Filter, 
  Trash2, 
  Share2,
  Calendar,
  MapPin,
  Star,
  IndianRupee,
  Users,
  Eye
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Favorites = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [filteredFavorites, setFilteredFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [loading, setLoading] = useState(true);

  // Mock favorites data - in real app, this would come from API
  const mockFavorites = [
    {
      id: 1,
      title: "Luxury PG for Girls in Koramangala",
      location: "Koramangala, Bangalore",
      rent: 15000,
      type: "Girls Only",
      rating: 4.8,
      reviews: 124,
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
      savedAt: "2024-01-15T10:30:00Z",
      amenities: ["WiFi", "AC", "Laundry", "Food", "Security"],
      available: true
    },
    {
      id: 2,
      title: "Modern Co-living Space in HSR Layout",
      location: "HSR Layout, Bangalore",
      rent: 12000,
      type: "Co-ed",
      rating: 4.6,
      reviews: 89,
      image: "https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=600",
      savedAt: "2024-01-10T14:20:00Z",
      amenities: ["WiFi", "Gym", "Laundry", "Food", "Security"],
      available: true
    },
    {
      id: 3,
      title: "Premium Executive PG",
      location: "Whitefield, Bangalore",
      rent: 18000,
      type: "Co-ed",
      rating: 4.9,
      reviews: 156,
      image: "https://images.pexels.com/photos/1571472/pexels-photo-1571472.jpeg?auto=compress&cs=tinysrgb&w=600",
      savedAt: "2024-01-08T09:15:00Z",
      amenities: ["WiFi", "AC", "Gym", "Swimming Pool", "Security"],
      available: false
    },
    {
      id: 4,
      title: "Cozy PG for Girls Near Metro",
      location: "Indiranagar, Bangalore",
      rent: 13000,
      type: "Girls Only",
      rating: 4.5,
      reviews: 92,
      image: "https://images.pexels.com/photos/1571466/pexels-photo-1571466.jpeg?auto=compress&cs=tinysrgb&w=600",
      savedAt: "2024-01-05T16:45:00Z",
      amenities: ["WiFi", "AC", "Laundry", "Food", "Security"],
      available: true
    }
  ];

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setFavorites(mockFavorites);
      setFilteredFavorites(mockFavorites);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = favorites.filter(fav =>
      fav.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fav.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort favorites
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));
        break;
      case 'price-low':
        filtered.sort((a, b) => a.rent - b.rent);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.rent - a.rent);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    setFilteredFavorites(filtered);
  }, [searchTerm, sortBy, favorites]);

  const removeFavorite = (id) => {
    setFavorites(prev => prev.filter(fav => fav.id !== id));
    toast.success('Removed from favorites');
  };

  const shareProperty = (property) => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: `Check out this amazing PG: ${property.title}`,
        url: `${window.location.origin}/listing/${property.id}`
      });
    } else {
      navigator.clipboard.writeText(`${window.location.origin}/listing/${property.id}`);
      toast.success('Link copied to clipboard!');
    }
  };

  const clearAllFavorites = () => {
    setFavorites([]);
    toast.success('All favorites cleared');
  };

  if (!user) {
    return (
      <div className="min-h-screen pt-20 px-4 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 text-center max-w-md"
        >
          <Heart className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Login Required</h2>
          <p className="text-white/80 mb-6">Please login to view your saved properties</p>
          <Link to="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Login Now
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-20 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="loading-dots">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
          <p className="text-white mt-4">Loading your favorites...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                My <span className="gradient-text">Favorites</span>
              </h1>
              <p className="text-white/80 text-lg">
                {filteredFavorites.length} saved properties
              </p>
            </div>
            
            {favorites.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={clearAllFavorites}
                className="btn-outline mt-4 md:mt-0 flex items-center space-x-2 text-red-400 border-red-400 hover:bg-red-400/10"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </motion.button>
            )}
          </div>
        </motion.div>

        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-12 text-center"
          >
            <Heart className="w-24 h-24 text-white/40 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-white mb-4">No Favorites Yet</h2>
            <p className="text-white/80 mb-8 max-w-md mx-auto">
              Start exploring properties and save your favorites to view them here. 
              Click the heart icon on any property to add it to your favorites.
            </p>
            <Link to="/search">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-2 mx-auto"
              >
                <Search className="w-5 h-5" />
                <span>Explore Properties</span>
              </motion.button>
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Search and Filter Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 mb-8"
            >
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search your favorites..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Filter className="w-5 h-5 text-white/60" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="input-field min-w-[150px]"
                    >
                      <option value="recent">Recently Added</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Favorites Grid */}
            <AnimatePresence>
              {filteredFavorites.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-card p-8 text-center"
                >
                  <Search className="w-16 h-16 text-white/40 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">No matches found</h3>
                  <p className="text-white/70">Try adjusting your search terms</p>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredFavorites.map((property, index) => (
                    <motion.div
                      key={property.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="glass-card overflow-hidden hover:bg-white/30 transition-all duration-300 group"
                    >
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        
                        {/* Availability Badge */}
                        <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${
                          property.available 
                            ? 'bg-green-500 text-white' 
                            : 'bg-red-500 text-white'
                        }`}>
                          {property.available ? 'Available' : 'Not Available'}
                        </div>

                        {/* Action Buttons */}
                        <div className="absolute top-3 right-3 flex space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => shareProperty(property)}
                            className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                          >
                            <Share2 className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeFavorite(property.id)}
                            className="p-2 bg-red-500/80 backdrop-blur-sm rounded-full text-white hover:bg-red-500 transition-colors"
                          >
                            <Heart className="w-4 h-4 fill-current" />
                          </motion.button>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-white text-lg line-clamp-2 flex-1">
                            {property.title}
                          </h3>
                        </div>

                        <div className="flex items-center space-x-1 text-white/80 mb-3">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{property.location}</span>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm font-medium text-white">{property.rating}</span>
                            <span className="text-sm text-white/60">({property.reviews})</span>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            property.type === 'Girls Only' ? 'bg-pink-100 text-pink-800' :
                            property.type === 'Boys Only' ? 'bg-blue-100 text-blue-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {property.type}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-4">
                          {property.amenities.slice(0, 3).map((amenity) => (
                            <span
                              key={amenity}
                              className="bg-white/10 text-white/80 px-2 py-1 rounded-full text-xs"
                            >
                              {amenity}
                            </span>
                          ))}
                          {property.amenities.length > 3 && (
                            <span className="bg-white/10 text-white/80 px-2 py-1 rounded-full text-xs">
                              +{property.amenities.length - 3} more
                            </span>
                          )}
                        </div>

                        <div className="flex justify-between items-center mb-4">
                          <div>
                            <span className="text-2xl font-bold text-white">₹{property.rent.toLocaleString()}</span>
                            <span className="text-white/60 text-sm">/month</span>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-white/60">Saved</div>
                            <div className="text-xs text-white/80">
                              {new Date(property.savedAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-3">
                          <Link to={`/listing/${property.id}`} className="flex-1">
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="w-full btn-primary flex items-center justify-center space-x-2"
                            >
                              <Eye className="w-4 h-4" />
                              <span>View Details</span>
                            </motion.button>
                          </Link>
                          {property.available && (
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="btn-secondary flex items-center space-x-2"
                            >
                              <Calendar className="w-4 h-4" />
                              <span>Book</span>
                            </motion.button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
};

export default Favorites;