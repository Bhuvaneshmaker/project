import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Edit,
  Save,
  X,
  Camera,
  Shield,
  Bell,
  CreditCard
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, getUserData } = useAuth();
  const userData = getUserData();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    email: user?.email || '',
    phone: userData?.phone || '',
    location: userData?.location || '',
    bio: userData?.bio || '',
    preferences: userData?.preferences || {
      emailNotifications: true,
      smsNotifications: false,
      marketingEmails: true
    }
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('preferences.')) {
      const prefKey = name.split('.')[1];
      setFormData({
        ...formData,
        preferences: {
          ...formData.preferences,
          [prefKey]: checked
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === 'checkbox' ? checked : value
      });
    }
  };

  const handleSave = () => {
    // In a real app, this would update the backend
    // For demo, we'll update localStorage
    const updatedUserData = {
      ...userData,
      ...formData,
      updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem(`user_${user.uid}`, JSON.stringify(updatedUserData));
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleCancel = () => {
    setFormData({
      displayName: user?.displayName || '',
      email: user?.email || '',
      phone: userData?.phone || '',
      location: userData?.location || '',
      bio: userData?.bio || '',
      preferences: userData?.preferences || {
        emailNotifications: true,
        smsNotifications: false,
        marketingEmails: true
      }
    });
    setIsEditing(false);
  };

  const profileSections = [
    {
      title: 'Personal Information',
      icon: User,
      fields: [
        { key: 'displayName', label: 'Full Name', icon: User, type: 'text' },
        { key: 'email', label: 'Email Address', icon: Mail, type: 'email', disabled: true },
        { key: 'phone', label: 'Phone Number', icon: Phone, type: 'tel' },
        { key: 'location', label: 'Location', icon: MapPin, type: 'text' }
      ]
    },
    {
      title: 'About',
      icon: Edit,
      fields: [
        { key: 'bio', label: 'Bio', icon: Edit, type: 'textarea' }
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Profile Settings
              </h1>
              <p className="text-white/80 text-lg">
                Manage your account information and preferences
              </p>
            </div>
            
            {!isEditing ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(true)}
                className="btn-primary flex items-center space-x-2 mt-4 md:mt-0"
              >
                <Edit className="w-5 h-5" />
                <span>Edit Profile</span>
              </motion.button>
            ) : (
              <div className="flex items-center space-x-3 mt-4 md:mt-0">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Save className="w-5 h-5" />
                  <span>Save</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCancel}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <X className="w-5 h-5" />
                  <span>Cancel</span>
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="glass rounded-xl p-6 text-center">
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto">
                  <User className="w-12 h-12 text-white" />
                </div>
                {isEditing && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute bottom-0 right-0 bg-white text-gray-700 p-2 rounded-full shadow-lg hover:bg-gray-50"
                  >
                    <Camera className="w-4 h-4" />
                  </motion.button>
                )}
              </div>
              
              <h2 className="text-xl font-semibold text-white mb-2">
                {formData.displayName || 'User'}
              </h2>
              <p className="text-white/60 mb-4">{formData.email}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center space-x-2 text-white/80">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {new Date(userData?.createdAt || Date.now()).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-white/80">
                  <Shield className="w-4 h-4" />
                  <span className="capitalize">{userData?.role || 'Tenant'}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Profile Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            {profileSections.map((section, sectionIndex) => {
              const SectionIcon = section.icon;
              return (
                <div key={section.title} className="glass rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
                    <SectionIcon className="w-5 h-5 mr-2" />
                    {section.title}
                  </h3>
                  
                  <div className="space-y-4">
                    {section.fields.map((field) => {
                      const FieldIcon = field.icon;
                      return (
                        <div key={field.key}>
                          <label className="block text-sm font-medium text-white mb-2">
                            {field.label}
                          </label>
                          <div className="relative">
                            <FieldIcon className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                            {field.type === 'textarea' ? (
                              <textarea
                                name={field.key}
                                value={formData[field.key]}
                                onChange={handleChange}
                                disabled={!isEditing || field.disabled}
                                rows={4}
                                className={`w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-white/60 ${
                                  (!isEditing || field.disabled) ? 'opacity-60 cursor-not-allowed' : ''
                                }`}
                                placeholder={`Enter your ${field.label.toLowerCase()}`}
                              />
                            ) : (
                              <input
                                type={field.type}
                                name={field.key}
                                value={formData[field.key]}
                                onChange={handleChange}
                                disabled={!isEditing || field.disabled}
                                className={`w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-white/60 ${
                                  (!isEditing || field.disabled) ? 'opacity-60 cursor-not-allowed' : ''
                                }`}
                                placeholder={`Enter your ${field.label.toLowerCase()}`}
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Preferences */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
                <Bell className="w-5 h-5 mr-2" />
                Notification Preferences
              </h3>
              
              <div className="space-y-4">
                {[
                  { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive booking updates via email' },
                  { key: 'smsNotifications', label: 'SMS Notifications', description: 'Receive important updates via SMS' },
                  { key: 'marketingEmails', label: 'Marketing Emails', description: 'Receive promotional offers and news' }
                ].map((pref) => (
                  <div key={pref.key} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div>
                      <div className="text-white font-medium">{pref.label}</div>
                      <div className="text-white/60 text-sm">{pref.description}</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name={`preferences.${pref.key}`}
                        checked={formData.preferences[pref.key]}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className="sr-only peer"
                      />
                      <div className={`relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600 ${
                        !isEditing ? 'opacity-60 cursor-not-allowed' : ''
                      }`}></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Account Actions */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Account Actions
              </h3>
              
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full text-left p-4 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-white"
                >
                  Change Password
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full text-left p-4 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-white"
                >
                  Download My Data
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full text-left p-4 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors text-red-400"
                >
                  Delete Account
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Profile;