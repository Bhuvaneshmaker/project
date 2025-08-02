import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Building, 
  Users, 
  IndianRupee, 
  TrendingUp,
  Plus,
  Eye,
  Edit,
  Trash2,
  Calendar,
  Star
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { mockOwnerListings } from '../../data/mockData';

const OwnerDashboard = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState(mockOwnerListings);
  const [showAddModal, setShowAddModal] = useState(false);

  const stats = [
    {
      title: 'Total Properties',
      value: listings.length,
      icon: Building,
      color: 'text-blue-400',
      change: '+2 this month'
    },
    {
      title: 'Total Bookings',
      value: listings.reduce((sum, listing) => sum + listing.bookings, 0),
      icon: Calendar,
      color: 'text-green-400',
      change: '+12 this month'
    },
    {
      title: 'Monthly Revenue',
      value: `₹${listings.reduce((sum, listing) => sum + listing.revenue, 0).toLocaleString()}`,
      icon: IndianRupee,
      color: 'text-purple-400',
      change: '+15% from last month'
    },
    {
      title: 'Occupancy Rate',
      value: '85%',
      icon: TrendingUp,
      color: 'text-orange-400',
      change: '+5% from last month'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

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
                Owner Dashboard
              </h1>
              <p className="text-white/80 text-lg">
                Welcome back, {user?.displayName || 'Owner'}!
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddModal(true)}
              className="btn-primary flex items-center space-x-2 mt-4 md:mt-0"
            >
              <Plus className="w-5 h-5" />
              <span>Add Property</span>
            </motion.button>
          </div>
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
                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-white/60 text-sm">{stat.title}</div>
                  </div>
                </div>
                <div className="text-green-400 text-sm">{stat.change}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Properties List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white flex items-center">
              <Building className="w-5 h-5 mr-2" />
              Your Properties
            </h2>
          </div>

          {listings.length === 0 ? (
            <div className="text-center py-12">
              <Building className="w-16 h-16 text-white/40 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No properties yet</h3>
              <p className="text-white/60 mb-6">Add your first property to start earning</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAddModal(true)}
                className="btn-primary flex items-center space-x-2 mx-auto"
              >
                <Plus className="w-5 h-5" />
                <span>Add Property</span>
              </motion.button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-3 px-4 text-white font-medium">Property</th>
                    <th className="text-left py-3 px-4 text-white font-medium">Location</th>
                    <th className="text-left py-3 px-4 text-white font-medium">Rent</th>
                    <th className="text-left py-3 px-4 text-white font-medium">Occupancy</th>
                    <th className="text-left py-3 px-4 text-white font-medium">Status</th>
                    <th className="text-left py-3 px-4 text-white font-medium">Revenue</th>
                    <th className="text-left py-3 px-4 text-white font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {listings.map((listing) => (
                    <motion.tr
                      key={listing.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-white/10 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="text-white font-medium">{listing.title}</div>
                      </td>
                      <td className="py-4 px-4 text-white/80">{listing.location}</td>
                      <td className="py-4 px-4 text-white">₹{listing.rent.toLocaleString()}</td>
                      <td className="py-4 px-4 text-white">{listing.occupancy}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(listing.status)}`}>
                          {listing.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-white">₹{listing.revenue.toLocaleString()}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 text-white/60 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 glass rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Recent Activity
          </h2>
          
          <div className="space-y-4">
            {[
              { action: 'New booking received', property: 'Luxury PG for Girls', time: '2 hours ago', type: 'booking' },
              { action: 'Property viewed', property: 'Modern Co-living Space', time: '4 hours ago', type: 'view' },
              { action: 'Review received', property: 'Luxury PG for Girls', time: '1 day ago', type: 'review' },
              { action: 'Payment received', property: 'Modern Co-living Space', time: '2 days ago', type: 'payment' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.type === 'booking' ? 'bg-green-400/20 text-green-400' :
                  activity.type === 'view' ? 'bg-blue-400/20 text-blue-400' :
                  activity.type === 'review' ? 'bg-yellow-400/20 text-yellow-400' :
                  'bg-purple-400/20 text-purple-400'
                }`}>
                  {activity.type === 'booking' && <Calendar className="w-5 h-5" />}
                  {activity.type === 'view' && <Eye className="w-5 h-5" />}
                  {activity.type === 'review' && <Star className="w-5 h-5" />}
                  {activity.type === 'payment' && <IndianRupee className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <div className="text-white font-medium">{activity.action}</div>
                  <div className="text-white/60 text-sm">{activity.property}</div>
                </div>
                <div className="text-white/40 text-sm">{activity.time}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OwnerDashboard;