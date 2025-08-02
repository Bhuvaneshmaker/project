import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Users, 
  Wifi, 
  Car, 
  Shield, 
  Utensils,
  Phone,
  Mail,
  Calendar,
  IndianRupee,
  CheckCircle,
  Heart
} from 'lucide-react';
import { mockListings } from '../data/mockData';
import BookingModal from '../components/Common/BookingModal';
import { useAuth } from '../context/AuthContext';

const ListingDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [listing, setListing] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const foundListing = mockListings.find(l => l.id === parseInt(id));
    setListing(foundListing);
  }, [id]);

  const getAmenityIcon = (amenity) => {
    const icons = {
      'WiFi': Wifi,
      'Parking': Car,
      'Security': Shield,
      'Food': Utensils,
      'AC': CheckCircle,
      'Laundry': CheckCircle,
      'Gym': CheckCircle,
      'Swimming Pool': CheckCircle
    };
    return icons[amenity] || CheckCircle;
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    // In a real app, this would save to backend
  };

  if (!listing) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="loading-dots">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
          <p className="text-white mt-4">Loading property details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Link
            to="/search"
            className="inline-flex items-center space-x-2 text-white hover:text-white/80 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Search</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-xl overflow-hidden"
            >
              <div className="relative h-96">
                <img
                  src={listing.images[currentImageIndex]}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Image Navigation */}
                {listing.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {listing.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-3 h-3 rounded-full transition-all ${
                          index === currentImageIndex
                            ? 'bg-white'
                            : 'bg-white/50 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnail Strip */}
              {listing.images.length > 1 && (
                <div className="p-4 flex space-x-3 overflow-x-auto">
                  {listing.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex
                          ? 'border-primary-500'
                          : 'border-transparent hover:border-white/50'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`View ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Property Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-xl p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{listing.title}</h1>
                  <div className="flex items-center space-x-4 text-white/80">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{listing.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span>{listing.rating}</span>
                      <span>({listing.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSave}
                  className={`p-3 rounded-full transition-all ${
                    isSaved 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  <Heart className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} />
                </motion.button>
              </div>

              <p className="text-white/80 text-lg leading-relaxed mb-6">
                {listing.description}
              </p>

              {/* Property Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-white/10 rounded-lg">
                  <IndianRupee className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">₹{listing.rent.toLocaleString()}</div>
                  <div className="text-white/60 text-sm">per month</div>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-lg">
                  <Users className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">{listing.occupancy}</div>
                  <div className="text-white/60 text-sm">occupancy</div>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-lg">
                  <Shield className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">{listing.type}</div>
                  <div className="text-white/60 text-sm">property type</div>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-lg">
                  <IndianRupee className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">₹{listing.deposit?.toLocaleString()}</div>
                  <div className="text-white/60 text-sm">security deposit</div>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {listing.amenities.map((amenity) => {
                    const Icon = getAmenityIcon(amenity);
                    return (
                      <div
                        key={amenity}
                        className="flex items-center space-x-2 p-3 bg-white/10 rounded-lg"
                      >
                        <Icon className="w-5 h-5 text-primary-400" />
                        <span className="text-white">{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Features */}
              {listing.features && (
                <div className="mt-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Special Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {listing.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center space-x-2 p-3 bg-white/10 rounded-lg"
                      >
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-white">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-xl p-6 sticky top-24"
            >
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-white mb-1">
                  ₹{listing.rent.toLocaleString()}
                </div>
                <div className="text-white/60">per month</div>
              </div>

              {user ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowBookingModal(true)}
                  className="w-full btn-primary flex items-center justify-center space-x-2 mb-4"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Now</span>
                </motion.button>
              ) : (
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full btn-primary flex items-center justify-center space-x-2 mb-4"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Login to Book</span>
                  </motion.button>
                </Link>
              )}

              <div className="text-center text-white/60 text-sm mb-6">
                {listing.available ? (
                  <span className="text-green-400">✓ Available for booking</span>
                ) : (
                  <span className="text-red-400">Currently not available</span>
                )}
              </div>

              {/* Owner Contact */}
              <div className="border-t border-white/20 pt-6">
                <h4 className="font-semibold text-white mb-4">Contact Owner</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">{listing.owner}</div>
                      <div className="text-white/60 text-sm">Property Owner</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-white/80">
                    <Phone className="w-4 h-4" />
                    <span>{listing.contact}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-xl p-6"
            >
              <h4 className="font-semibold text-white mb-4">Quick Info</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/60">Property Type</span>
                  <span className="text-white">{listing.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Occupancy</span>
                  <span className="text-white">{listing.occupancy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Security Deposit</span>
                  <span className="text-white">₹{listing.deposit?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Rating</span>
                  <span className="text-white flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                    {listing.rating}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        listing={listing}
      />
    </div>
  );
};

export default ListingDetail;