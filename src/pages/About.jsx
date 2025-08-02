import { motion } from 'framer-motion';
import { 
  Users, 
  Shield, 
  Award, 
  Heart, 
  Target, 
  Zap,
  CheckCircle,
  Star,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, label: 'Happy Residents', value: '50,000+', color: 'text-blue-400' },
    { icon: Shield, label: 'Verified Properties', value: '2,500+', color: 'text-green-400' },
    { icon: Award, label: 'Years of Experience', value: '8+', color: 'text-purple-400' },
    { icon: Star, label: 'Average Rating', value: '4.9', color: 'text-yellow-400' }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'All properties are thoroughly verified with 24/7 security and CCTV surveillance for your peace of mind.'
    },
    {
      icon: Zap,
      title: 'Quick Booking',
      description: 'Book your perfect PG in minutes with our streamlined process and instant confirmation system.'
    },
    {
      icon: Heart,
      title: 'Community Living',
      description: 'Join a vibrant community of like-minded individuals and build lasting friendships.'
    },
    {
      icon: Target,
      title: 'Perfect Match',
      description: 'Our smart matching algorithm helps you find the perfect accommodation based on your preferences.'
    }
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO & Founder',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Visionary leader with 10+ years in real estate technology.'
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Operations',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Expert in property management and customer satisfaction.'
    },
    {
      name: 'Amit Patel',
      role: 'Technology Lead',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Tech innovator building the future of accommodation booking.'
    },
    {
      name: 'Sneha Reddy',
      role: 'Customer Success',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Dedicated to ensuring every resident has an amazing experience.'
    }
  ];

  const values = [
    {
      title: 'Transparency',
      description: 'We believe in complete transparency in pricing, policies, and property details.',
      icon: CheckCircle
    },
    {
      title: 'Quality',
      description: 'Every property on our platform meets our strict quality and safety standards.',
      icon: Award
    },
    {
      title: 'Community',
      description: 'We foster a sense of community and belonging among all our residents.',
      icon: Users
    },
    {
      title: 'Innovation',
      description: 'We continuously innovate to make finding and booking accommodations easier.',
      icon: Zap
    }
  ];

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About <span className="gradient-text">PG Finder</span>
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            We're revolutionizing the way people find and book PG accommodations. 
            Our mission is to make quality housing accessible, affordable, and hassle-free for everyone.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <Icon className={`w-12 h-12 ${stat.color} mx-auto mb-4`} />
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Our Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass-card p-8 md:p-12 mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Story</h2>
              <p className="text-white/90 text-lg mb-6 leading-relaxed">
                Founded in 2016, PG Finder started with a simple idea: finding quality accommodation 
                shouldn't be a stressful experience. Our founders, having experienced the challenges 
                of finding suitable PG accommodations firsthand, decided to create a platform that 
                would make this process seamless and transparent.
              </p>
              <p className="text-white/90 text-lg leading-relaxed">
                Today, we're proud to be India's leading PG booking platform, serving thousands 
                of students and working professionals across major cities. Our commitment to quality, 
                safety, and customer satisfaction has made us the trusted choice for accommodation seekers.
              </p>
            </div>
            <div className="relative">
              <motion.img
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our Story"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose Us?</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              We're committed to providing the best accommodation booking experience with these key features
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card p-8 hover:bg-white/30 transition-all duration-300"
                >
                  <Icon className="w-12 h-12 text-primary-400 mb-6" />
                  <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
                  <p className="text-white/80 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Our Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Values</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              These core values guide everything we do and shape our commitment to excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card p-6 text-center hover:bg-white/30 transition-all duration-300"
                >
                  <Icon className="w-10 h-10 text-primary-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-3">{value.title}</h3>
                  <p className="text-white/80 text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Meet Our Team</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              The passionate individuals behind PG Finder who work tirelessly to serve you better
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-6 text-center hover:bg-white/30 transition-all duration-300"
              >
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white/20"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{member.name}</h3>
                <p className="text-primary-300 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-white/80 text-sm leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="glass-card p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Get in Touch</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Have questions or want to learn more about our services? We'd love to hear from you!
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-8">
            <div className="flex items-center space-x-3 text-white">
              <Phone className="w-5 h-5 text-primary-400" />
              <span>+91 9876543210</span>
            </div>
            <div className="flex items-center space-x-3 text-white">
              <Mail className="w-5 h-5 text-primary-400" />
              <span>hello@pgfinder.com</span>
            </div>
            <div className="flex items-center space-x-3 text-white">
              <MapPin className="w-5 h-5 text-primary-400" />
              <span>Bangalore, India</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Contact Us
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              Join Our Team
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;