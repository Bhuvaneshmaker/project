import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, SlidersHorizontal } from 'lucide-react';
import SearchBar from '../components/Common/SearchBar';
import ListingCard from '../components/Common/ListingCard';
import { mockListings } from '../data/mockData';

const Search = () => {
  const [listings, setListings] = useState(mockListings);
  const [filteredListings, setFilteredListings] = useState(mockListings);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    minRent: '',
    maxRent: '',
    type: '',
    rating: '',
    amenities: []
  });

  const handleSearch = (searchData) => {
    let filtered = listings;

    if (searchData.searchTerm) {
      filtered = filtered.filter(listing =>
        listing.title.toLowerCase().includes(searchData.searchTerm.toLowerCase()) ||
        listing.location.toLowerCase().includes(searchData.searchTerm.toLowerCase())
      );
    }

    if (searchData.location) {
      filtered = filtered.filter(listing =>
        listing.location.toLowerCase().includes(searchData.location.toLowerCase())
      );
    }

    setFilteredListings(filtered);
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const handleAmenityToggle = (amenity) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    
    const newFilters = { ...filters, amenities: newAmenities };
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const applyFilters = (currentFilters) => {
    let filtered = listings;

    if (currentFilters.minRent) {
      filtered = filtered.filter(listing => listing.rent >= parseInt(currentFilters.minRent));
    }

    if (currentFilters.maxRent) {
      filtered = filtered.filter(listing => listing.rent <= parseInt(currentFilters.maxRent));
    }

    if (currentFilters.type) {
      filtered = filtered.filter(listing => listing.type === currentFilters.type);
    }

    if (currentFilters.rating) {
      filtered = filtered.filter(listing => listing.rating >= parseFloat(currentFilters.rating));
    }

    if (currentFilters.amenities.length > 0) {
      filtered = filtered.filter(listing =>
        currentFilters.amenities.every(amenity =>
          listing.amenities.includes(amenity)
        )
      );
    }

    setFilteredListings(filtered);
  };

  const clearFilters = () => {
    setFilters({
      minRent: '',
      maxRent: '',
      type: '',
      rating: '',
      amenities: []
    });
    setFilteredListings(listings);
  };

  const allAmenities = [...new Set(listings.flatMap(listing => listing.amenities))];

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Find Your Perfect PG
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/80 text-lg"
          >
            Discover {filteredListings.length} amazing properties
          </motion.p>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <SearchBar 
            onSearch={handleSearch} 
            showFilters={true}
            onFilterToggle={() => setShowFilters(!showFilters)}
          />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, x: -300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                className="lg:w-80"
              >
                <div className="glass rounded-xl p-6 sticky top-24">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-white flex items-center">
                      <SlidersHorizontal className="w-5 h-5 mr-2" />
                      Filters
                    </h3>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={clearFilters}
                        className="text-sm text-white/70 hover:text-white"
                      >
                        Clear All
                      </button>
                      <button
                        onClick={() => setShowFilters(false)}
                        className="lg:hidden text-white/70 hover:text-white"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Price Range */}
                    <div>
                      <h4 className="font-medium text-white mb-3">Price Range</h4>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="number"
                          placeholder="Min"
                          value={filters.minRent}
                          onChange={(e) => handleFilterChange('minRent', e.target.value)}
                          className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <input
                          type="number"
                          placeholder="Max"
                          value={filters.maxRent}
                          onChange={(e) => handleFilterChange('maxRent', e.target.value)}
                          className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    </div>

                    {/* Property Type */}
                    <div>
                      <h4 className="font-medium text-white mb-3">Property Type</h4>
                      <select
                        value={filters.type}
                        onChange={(e) => handleFilterChange('type', e.target.value)}
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">All Types</option>
                        <option value="Girls Only">Girls Only</option>
                        <option value="Boys Only">Boys Only</option>
                        <option value="Co-ed">Co-ed</option>
                      </select>
                    </div>

                    {/* Rating */}
                    <div>
                      <h4 className="font-medium text-white mb-3">Minimum Rating</h4>
                      <select
                        value={filters.rating}
                        onChange={(e) => handleFilterChange('rating', e.target.value)}
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Any Rating</option>
                        <option value="4.5">4.5+ Stars</option>
                        <option value="4.0">4.0+ Stars</option>
                        <option value="3.5">3.5+ Stars</option>
                      </select>
                    </div>

                    {/* Amenities */}
                    <div>
                      <h4 className="font-medium text-white mb-3">Amenities</h4>
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {allAmenities.map((amenity) => (
                          <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={filters.amenities.includes(amenity)}
                              onChange={() => handleAmenityToggle(amenity)}
                              className="rounded border-white/20 bg-white/10 text-primary-500 focus:ring-primary-500"
                            />
                            <span className="text-white text-sm">{amenity}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results */}
          <div className="flex-1">
            {filteredListings.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <div className="glass rounded-xl p-8">
                  <h3 className="text-xl font-semibold text-white mb-2">No properties found</h3>
                  <p className="text-white/70">Try adjusting your search criteria</p>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredListings.map((listing, index) => (
                  <motion.div
                    key={listing.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <ListingCard listing={listing} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;