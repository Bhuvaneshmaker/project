import { motion } from 'framer-motion';
import { 
  Home, 
  Users, 
  Shield, 
  Wifi, 
  Car, 
  Utensils,
  Dumbbell,
  Waves,
  Camera,
  Clock,
  CheckCircle,
  Star,
  ArrowRight,
  Building,
  MapPin,
  IndianRupee
} from 'lucide-react';

const Services = () => {
  const mainServices = [
    {
      icon: Home,
      title: 'PG Accommodation',
      description: 'Find the perfect paying guest accommodation with all modern amenities and facilities.',
      features: ['Fully Furnished Rooms', 'Modern Amenities', 'Safe & Secure', '24/7 Support'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Building,
      title: 'Co-living Spaces',
      description: 'Experience modern co-living with like-minded individuals in premium locations.',
      features: ['Community Events', 'Shared Spaces', 'Networking', 'Premium Locations'],
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Users,
      title: 'Property Management',
      description: 'Complete property management solutions for owners looking to rent their spaces.',
      features: ['Tenant Screening', 'Maintenance', 'Rent Collection', 'Legal Support'],
      color: 'from-green-500 to-blue-600'
    }
  ];

  const amenities = [
    { icon: Wifi, name: 'High-Speed WiFi', description: 'Unlimited high-speed internet connectivity' },
    { icon: Shield, name: '24/7 Security', description: 'Round-the-clock security with CCTV surveillance' },
    { icon: Utensils, name: 'Meal Service', description: 'Nutritious and hygienic meal options' },
    { icon: Car, name: 'Parking', description: 'Secure parking for bikes and cars' },
    { icon: Dumbbell, name: 'Fitness Center', description: 'Well-equipped gym and fitness facilities' },
    { icon: Waves, name: 'Swimming Pool', description: 'Refreshing swimming pool for relaxation' },
    { icon: Camera, name: 'CCTV Monitoring', description: 'Complete CCTV coverage for safety' },
    { icon: Clock, name: 'Flexible Timings', description: 'No strict entry/exit time restrictions' }
  ];

  const propertyTypes = [
    {
      title: 'Luxury PG',
      price: '₹15,000 - ₹25,000',
      features: ['AC Rooms', 'Attached Bathroom', 'Premium Amenities', 'Housekeeping'],
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
      popular: true
    },
    {
      title: 'Standard PG',
      price: '₹8,000 - ₹15,000',
      features: ['Furnished Rooms', 'Shared Bathroom', 'Basic Amenities', 'Meals Included'],
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=600',
      popular: false
    },
    {
      title: 'Budget PG',
      price: '₹5,000 - ₹8,000',
      features: ['Basic Furniture', 'Shared Facilities', 'Essential Amenities', 'Affordable'],
      image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=600',
      popular: false
    },
    {
      title: 'Co-living Space',
      price: '₹12,000 - ₹20,000',
      features: ['Modern Design', 'Community Areas', 'Events & Activities', 'Premium Location'],
      image: 'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=600',
      popular: false
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Search & Filter',
      description: 'Use our advanced search to find properties that match your preferences and budget.',
      icon: MapPin
    },
    {
      step: '02',
      title: 'Visit & Inspect',
      description: 'Schedule visits to shortlisted properties and inspect them thoroughly.',
      icon: Camera
    },
    {
      step: '03',
      title: 'Book & Pay',
      description: 'Complete the booking process with secure payment options.',
      icon: IndianRupee
    },
    {
      step: '04',
      title: 'Move In',
      description: 'Complete documentation and move into your new home hassle-free.',
      icon: Home
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Happy Residents' },
    { number: '2,500+', label: 'Properties Listed' },
    { number: '25+', label: 'Cities Covered' },
    { number: '4.9', label: 'Average Rating' }
  ];

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Comprehensive accommodation solutions designed to make your stay comfortable, 
            safe, and memorable. From budget-friendly PGs to luxury co-living spaces.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-white/80 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What We Offer</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Comprehensive accommodation solutions tailored to your needs and preferences
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mainServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card p-8 hover:bg-white/30 transition-all duration-300 group"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">{service.title}</h3>
                  <p className="text-white/80 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-white/90 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Property Types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Property Types</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Choose from our wide range of accommodation options to suit your budget and lifestyle
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {propertyTypes.map((property, index) => (
              <motion.div
                key={property.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card overflow-hidden hover:bg-white/30 transition-all duration-300 group relative"
              >
                {property.popular && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                    Popular
                  </div>
                )}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">{property.title}</h3>
                  <p className="text-primary-300 font-bold mb-4">{property.price}</p>
                  <ul className="space-y-2">
                    {property.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-white/80 text-sm">
                        <CheckCircle className="w-3 h-3 text-green-400 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Amenities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Premium Amenities</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Enjoy world-class amenities designed to enhance your living experience
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {amenities.map((amenity, index) => {
              const Icon = amenity.icon;
              return (
                <motion.div
                  key={amenity.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-6 text-center hover:bg-white/30 transition-all duration-300 group"
                >
                  <Icon className="w-12 h-12 text-primary-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-white font-semibold mb-2">{amenity.name}</h3>
                  <p className="text-white/70 text-sm">{amenity.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Simple and straightforward process to find and book your perfect accommodation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center relative"
                >
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary-500 to-transparent transform -translate-x-1/2" />
                  )}
                  <div className="glass-card p-6 hover:bg-white/30 transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-primary-300 font-bold text-sm mb-2">STEP {step.step}</div>
                    <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>
                    <p className="text-white/80 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="glass-card p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Find Your Perfect Home?</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied residents who found their ideal accommodation through our platform.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center justify-center space-x-2"
            >
              <span>Start Searching</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <Building className="w-5 h-5" />
              <span>List Your Property</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;