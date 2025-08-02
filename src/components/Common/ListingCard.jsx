import { motion } from 'framer-motion';
import { Heart, Star, MapPin, Users, Wifi, Car, Shield, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const ListingCard = ({ listing, onSave }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
    if (onSave) onSave(listing.id);
  };

  const getAmenityIcon = (amenity) => {
    const icons = {
      'WiFi': Wifi,
      'Parking': Car,
      'Security': Shield,
      'Food': Utensils,
    };
    return icons[amenity] || Users;
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Girls Only':
        return 'bg-pink-100 text-pink-800';
      case 'Boys Only':
        return 'bg-blue-100 text-blue-800';
      case 'Co-ed':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="card-hover"
    >
      <Link to={`/listing/${listing.id}`} className="block">
        <div className="glass rounded-xl overflow-hidden shadow-lg">
          {/* Image */}
          <div className="relative h-48 overflow-hidden">
            <motion.img
              src={listing.images[0]}
              alt={listing.title}
              className={`w-full h-full object-cover transition-all duration-500 ${
                imageLoaded ? 'scale-100' : 'scale-110'
              }`}
              onLoad={() => setImageLoaded(true)}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
            
            {/* Save Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleSave}
              className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
                isSaved 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white/80 text-gray-600 hover:bg-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </motion.button>

            {/* Type Badge */}
            <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(listing.type)}`}>
              {listing.type}
            </div>

            {/* Available Badge */}
            {listing.available && (
              <div className="absolute bottom-3 left-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                Available
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Title and Rating */}
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-gray-800 text-lg line-clamp-2 flex-1">
                {listing.title}
              </h3>
              <div className="flex items-center space-x-1 ml-2">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium text-gray-700">{listing.rating}</span>
                <span className="text-sm text-gray-500">({listing.reviews})</span>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center space-x-1 text-gray-600 mb-3">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{listing.location}</span>
            </div>

            {/* Amenities */}
            <div className="flex flex-wrap gap-2 mb-4">
              {listing.amenities.slice(0, 4).map((amenity) => {
                const Icon = getAmenityIcon(amenity);
                return (
                  <div
                    key={amenity}
                    className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-full text-xs text-gray-600"
                  >
                    <Icon className="w-3 h-3" />
                    <span>{amenity}</span>
                  </div>
                );
              })}
              {listing.amenities.length > 4 && (
                <div className="bg-gray-100 px-2 py-1 rounded-full text-xs text-gray-600">
                  +{listing.amenities.length - 4} more
                </div>
              )}
            </div>

            {/* Price and Occupancy */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-2xl font-bold text-gray-800">₹{listing.rent.toLocaleString()}</span>
                <span className="text-gray-500 text-sm">/month</span>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">{listing.occupancy}</div>
                <div className="text-xs text-gray-500">Occupancy</div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ListingCard;