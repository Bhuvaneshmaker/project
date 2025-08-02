import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Heart, 
  Clock, 
  CheckCircle, 
  XCircle, 
  MapPin,
  Star,
  IndianRupee
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { mockBookings } from '../../data/mockData';

const TenantDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [savedListings, setSavedListings] = useState([]);

  useEffect(() => {
    // Load user bookings from localStorage
    const userBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    setBookings(userBookings);

    // Load saved listings from localStorage
    const saved = JSON.parse(localStorage.getItem('savedListings') || '[]');
    setSavedListings(saved);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = [
    {
      title: 'Active Bookings',
      value: bookings.filter(b => b.status === 'confirmed').length,
      icon: CheckCircle,
      color: 'text-green-400'
    },
    {
      title: 'Pending Requests',
      value: bookings.filter(b => b.status === 'pending').length,
      icon: Clock,
      color: 'text-yellow-400'
    },
    {
      title: 'Saved Properties',
      value: savedListings.length,
      icon: Heart,
      color: 'text-red-400'
    },
    {
      title: 'Total Spent',
      value: `₹${bookings.reduce((sum, b) => sum + (b.amount || 0), 0).toLocaleString()}`,
      icon: IndianRupee,
      color: 'text-blue-400'
    }
  ];

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Welcome back, {user?.displayName || 'User'}!
          </h1>
          <p className="text-white/80 text-lg">
            Manage your bookings and saved properties
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.title}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Bookings */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Recent Bookings
              </h2>
            </div>

            {bookings.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-white/40 mx-auto mb-4" />
                <p className="text-white/60">No bookings yet</p>
                <p className="text-white/40 text-sm">Start exploring properties to make your first booking</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.slice(0, 5).map((booking) => (
                  <div
                    key={booking.id}
                    className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-white">{booking.listingTitle}</h3>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(booking.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                    <div className="text-white/60 text-sm space-y-1">
                      <div>Check-in: {new Date(booking.checkIn).toLocaleDateString()}</div>
                      <div>Amount: ₹{booking.amount?.toLocaleString()}</div>
                      <div>Booked: {new Date(booking.bookingDate).toLocaleDateString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Saved Properties */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white flex items-center">
                <Heart className="w-5 h-5 mr-2" />
                Saved Properties
              </h2>
            </div>

            {savedListings.length === 0 ? (
              <div className="text-center py-8">
                <Heart className="w-12 h-12 text-white/40 mx-auto mb-4" />
                <p className="text-white/60">No saved properties</p>
                <p className="text-white/40 text-sm">Save properties you like to view them later</p>
              </div>
            ) : (
              <div className="space-y-4">
                {savedListings.slice(0, 5).map((listing) => (
                  <div
                    key={listing.id}
                    className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-colors"
                  >
                    <div className="flex items-start space-x-3">
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-white mb-1">{listing.title}</h3>
                        <div className="flex items-center space-x-2 text-white/60 text-sm mb-1">
                          <MapPin className="w-3 h-3" />
                          <span>{listing.location}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-400 fill-current" />
                            <span className="text-white/60 text-sm">{listing.rating}</span>
                          </div>
                          <span className="text-white font-medium">₹{listing.rent?.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 glass rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary flex items-center justify-center space-x-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Book a Property</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <Heart className="w-5 h-5" />
              <span>View Saved</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <MapPin className="w-5 h-5" />
              <span>Explore Areas</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TenantDashboard;