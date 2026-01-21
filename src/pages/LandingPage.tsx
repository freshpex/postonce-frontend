import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Share2, 
  Lock, 
  Sparkles,
  Twitter,
  Facebook,
  Instagram,
  Linkedin,
  ArrowRight,
  Check,
  Calendar,
  BarChart3,
  Users,
  Globe,
  Wand2,
  Layers
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lightning Fast',
      description: 'Post to all platforms in seconds, not minutes'
    },
    {
      icon: <Share2 className="w-8 h-8" />,
      title: 'Multi-Platform',
      description: 'Twitter, Facebook, Instagram, and more'
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: 'Secure & Private',
      description: 'Your data is encrypted and protected'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Beautiful Interface',
      description: 'Intuitive design that you\'ll love using'
    }
  ];

  const platforms = [
    { name: 'Twitter', icon: <Twitter />, color: 'text-blue-400' },
    { name: 'Facebook', icon: <Facebook />, color: 'text-blue-600' },
    { name: 'Instagram', icon: <Instagram />, color: 'text-pink-500' },
    { name: 'LinkedIn', icon: <Linkedin />, color: 'text-blue-700' }
  ];

  const pricingFeatures = [
    'Post to unlimited platforms',
    'Upload images & media',
    'Real-time analytics',
    '24/7 customer support',
    'Secure cloud storage',
    'No hidden fees'
  ];

  const useCases = [
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Creators & Influencers',
      description: 'Keep followers engaged across every platform without extra work.'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Growth Teams',
      description: 'Launch campaigns, track engagement, and iterate faster.'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Global Brands',
      description: 'Maintain consistent messaging at scale for every market.'
    }
  ];

  const workflowHighlights = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: 'Plan content in minutes',
      description: 'Draft, schedule, and organize everything in one place.'
    },
    {
      icon: <Wand2 className="w-6 h-6" />,
      title: 'Polished formatting tools',
      description: 'Bold, links, and styling built right into the editor.'
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Reusable media library',
      description: 'Store images and videos once, reuse everywhere.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-postonce-accent/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-postonce-1/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeIn} className="mb-6">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-postonce-1 to-postonce-accent text-white rounded-full text-sm font-semibold mb-4">
                  🚀 Welcome to PostOnce
                </span>
              </motion.div>

              <motion.h1 
                variants={fadeIn}
                className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              >
                Post Once,
                <span className="gradient-text"> Publish Everywhere</span>
              </motion.h1>

              <motion.p 
                variants={fadeIn}
                className="text-xl text-gray-600 mb-8 max-w-2xl"
              >
                Save time and amplify your reach. Create one post and automatically publish it across all your social media platforms in seconds.
              </motion.p>

              <motion.div 
                variants={fadeIn}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <button 
                  onClick={onGetStarted}
                  className="btn-primary flex items-center justify-center gap-2 text-lg group"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="btn-secondary text-lg">
                  Watch Demo
                </button>
              </motion.div>

              {/* Platform Icons */}
              <motion.div 
                variants={fadeIn}
                className="mt-12 flex items-center gap-6 justify-center lg:justify-start"
              >
                <span className="text-gray-500 text-sm">Works with:</span>
                {platforms.map((platform, index) => (
                  <motion.div
                    key={platform.name}
                    className={`${platform.color} transform hover:scale-110 transition-transform`}
                    whileHover={{ y: -5 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    {platform.icon}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80" 
                  alt="Person working on laptop"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-postonce-1/20 to-transparent" />
              </div>

              {/* Floating Cards */}
              <motion.div
                className="absolute -top-6 -left-6 bg-white p-4 rounded-xl shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-postonce-accent flex items-center justify-center text-white">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Posted!</p>
                    <p className="text-xs text-gray-500">4 platforms</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-8 h-8 text-postonce-accent" />
                  <div>
                    <p className="text-sm font-semibold">Time Saved</p>
                    <p className="text-lg font-bold gradient-text">45 mins</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-12 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-700">256-bit</div>
              <div className="text-sm text-gray-500">SSL Encryption</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-700">GDPR</div>
              <div className="text-sm text-gray-500">Compliant</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-700">99.9%</div>
              <div className="text-sm text-gray-500">Uptime SLA</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-700">24/7</div>
              <div className="text-sm text-gray-500">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="gradient-text">PostOnce</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage your social media presence in one powerful platform
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="card text-center group hover:border-postonce-accent border-2 border-transparent"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-postonce-1 to-postonce-accent text-white mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Built for Every <span className="gradient-text">Social Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From solo creators to global brands, PostOnce scales with your workflow.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card bg-white hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-postonce-accent/10 text-postonce-accent flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Everything you need to <span className="gradient-text">ship faster</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Plan, create, and publish with a smooth flow that keeps your team aligned.
              </p>
              <div className="space-y-4">
                {workflowHighlights.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-postonce-1/10 text-postonce-1 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&q=80"
                  alt="Social media planning"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 left-6 bg-white rounded-xl shadow-lg px-6 py-4">
                <p className="text-sm text-gray-500">Avg. time to publish</p>
                <p className="text-2xl font-bold gradient-text">2 minutes</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-postonce-1 to-postonce-10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple. Powerful. Effective.
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Get started in 3 easy steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Connect Your Accounts',
                description: 'Link your social media accounts securely in seconds',
                image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&q=80'
              },
              {
                step: '2',
                title: 'Create Your Post',
                description: 'Write once and add images or media',
                image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&q=80'
              },
              {
                step: '3',
                title: 'Publish Everywhere',
                description: 'Click once and watch it go live across all platforms',
                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="absolute -top-6 -left-6 w-12 h-12 rounded-full bg-postonce-accent flex items-center justify-center text-2xl font-bold shadow-lg z-10">
                  {step.step}
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden hover:bg-white/20 transition-all">
                  <img 
                    src={step.image}
                    alt={step.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                    <p className="text-white/80">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section - Before vs After */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Stop Wasting Time on <span className="gradient-text">Repetitive Tasks</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Without PostOnce */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card bg-red-50 border-2 border-red-200"
            >
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500 text-white text-3xl mb-4">
                  ✗
                </div>
                <h3 className="text-2xl font-bold text-red-700">Without PostOnce</h3>
              </div>
              <ul className="space-y-4">
                {[
                  'Log into 5+ different platforms',
                  'Copy and paste content repeatedly',
                  'Upload same image multiple times',
                  'Waste 45+ minutes per post',
                  'Risk inconsistent messaging',
                  'Miss optimal posting times'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-red-700">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>{item}</span>
                  </li>
                ))}\n              </ul>
            </motion.div>

            {/* With PostOnce */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card bg-green-50 border-2 border-green-500 relative"
            >
              <div className="absolute -top-4 -right-4 bg-postonce-accent text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                Better Way!
              </div>
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500 text-white text-3xl mb-4">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-green-700">With PostOnce</h3>
              </div>
              <ul className="space-y-4">
                {[
                  'Write once in one interface',
                  'Click one button to publish',
                  'Upload image once, use everywhere',
                  'Done in under 2 minutes',
                  'Consistent brand voice',
                  'Schedule for peak engagement'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-green-700">
                    <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}\n              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button 
              onClick={onGetStarted}
              className="btn-primary inline-flex items-center gap-2 text-lg group"
            >
              Start Saving Time Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, Transparent <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-xl text-gray-600">Start free, upgrade when you need to</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto"
          >
            <div className="card border-2 border-postonce-accent relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-postonce-accent text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                POPULAR
              </div>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Pro Plan</h3>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-bold gradient-text">$9</span>
                  <span className="text-gray-500">/month</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8">
                {pricingFeatures.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <Check className="w-5 h-5 text-postonce-accent flex-shrink-0" />
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <button 
                onClick={onGetStarted}
                className="w-full btn-primary justify-center"
              >
                Start Free Trial
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Loved by <span className="gradient-text">Creators</span>
            </h2>
            <p className="text-xl text-gray-600">See what our users are saying</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Content Creator',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
                text: 'PostOnce saved me hours every week! I can focus on creating content instead of copying and pasting across platforms.'
              },
              {
                name: 'Mike Chen',
                role: 'Social Media Manager',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
                text: 'Managing 20+ client accounts became a breeze. This tool is a game-changer for agencies.'
              },
              {
                name: 'Emily Rodriguez',
                role: 'Entrepreneur',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
                text: 'The best investment for my business. My engagement increased by 300% since I started posting consistently.'
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="card bg-white hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.text}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-postonce-accent text-xl">★</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '10K+', label: 'Active Users' },
              { number: '500K+', label: 'Posts Published' },
              { number: '45min', label: 'Time Saved Daily' },
              { number: '99.9%', label: 'Uptime' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-5xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations & Compliance */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Trusted integrations, <span className="gradient-text">secure by design</span>
            </h2>
            <p className="text-xl text-gray-600">
              Connect the platforms you already use with peace of mind.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="card bg-white">
              <h3 className="text-2xl font-bold mb-6">Platform Connections</h3>
              <div className="grid grid-cols-2 gap-4">
                {platforms.map((platform) => (
                  <div key={platform.name} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                    <div className={`${platform.color}`}>{platform.icon}</div>
                    <span className="font-medium text-gray-700">{platform.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card bg-white">
              <h3 className="text-2xl font-bold mb-6">Compliance & Security</h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-postonce-accent mt-0.5" />
                  OAuth-based access — no passwords stored
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-postonce-accent mt-0.5" />
                  Encrypted storage for uploads and tokens
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-postonce-accent mt-0.5" />
                  GDPR-aligned data retention controls
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-postonce-accent mt-0.5" />
                  24/7 monitoring and uptime SLAs
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: 'How does PostOnce work?',
                a: 'Simply connect your social media accounts, create your content once, and PostOnce automatically publishes it across all your connected platforms simultaneously.'
              },
              {
                q: 'Is my data secure?',
                a: 'Absolutely! We use bank-level encryption and never store your social media passwords. All connections use secure OAuth protocols.'
              },
              {
                q: 'Can I schedule posts?',
                a: 'Yes! You can schedule posts for optimal times or publish immediately. Our analytics will help you find the best times to post.'
              },
              {
                q: 'What platforms are supported?',
                a: 'We currently support Twitter, Facebook, Instagram, and LinkedIn, with more platforms being added regularly.'
              },
              {
                q: 'Can I cancel anytime?',
                a: 'Yes! No contracts, no commitments. Cancel anytime with just one click from your dashboard.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card bg-white hover:shadow-lg transition-all"
              >
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <span className="text-postonce-accent">Q:</span>
                  {faq.q}
                </h3>
                <p className="text-gray-600 pl-6">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-postonce-1 via-postonce-10 to-postonce-accent text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Amplify Your Voice?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of content creators who save hours every week with PostOnce
            </p>
            <button 
              onClick={onGetStarted}
              className="bg-white text-postonce-1 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all inline-flex items-center gap-2"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="gradient-text text-3xl font-bold mb-4">PostOnce</div>
          <p className="text-gray-400 mb-6">Post Once, Publish Everywhere</p>
          <p className="text-gray-500 text-sm">
            © 2026 PostOnce. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
