import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Users, TrendingUp, Zap, Database, Shield } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div 
        className="max-w-4xl mx-auto mb-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold mb-6">About SentimentScope</h1>
        <p className="text-xl text-gray-600">
          We help content creators understand their audience by analyzing comments and extracting meaningful insights.
        </p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            SentimentScope was created with a simple mission: to help content creators understand their audience's true feelings about their content.
          </p>
          <p className="text-gray-700 mb-4">
            By analyzing comments and extracting sentiment and themes, we provide creators with valuable insights that they can use to improve their content and engagement.
          </p>
          <p className="text-gray-700">
            Our goal is to make sophisticated sentiment analysis accessible to all content creators, regardless of their technical background or platform of choice.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <img 
            src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" 
            alt="Team working together" 
            className="rounded-lg shadow-lg w-full h-auto object-cover"
          />
        </motion.div>
      </div>
      
      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-8 text-center">Why Choose SentimentScope?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<BarChart3 className="text-primary-600\" size={24} />}
            title="Advanced Analytics"
            description="Our sophisticated algorithms analyze sentiment with high accuracy, giving you reliable insights."
            delay={0.4}
          />
          <FeatureCard 
            icon={<Users className="text-primary-600\" size={24} />}
            title="Audience Understanding"
            description="Discover what your audience truly thinks about your content, beyond basic metrics."
            delay={0.5}
          />
          <FeatureCard 
            icon={<TrendingUp className="text-primary-600\" size={24} />}
            title="Content Improvement"
            description="Use insights to create content that resonates better with your audience."
            delay={0.6}
          />
          <FeatureCard 
            icon={<Zap className="text-primary-600\" size={24} />}
            title="Fast Processing"
            description="Get results quickly, even for posts with thousands of comments."
            delay={0.7}
          />
          <FeatureCard 
            icon={<Database className="text-primary-600\" size={24} />}
            title="Multi-Platform Support"
            description="Works with Instagram, TikTok, YouTube, Facebook, and Twitter."
            delay={0.8}
          />
          <FeatureCard 
            icon={<Shield className="text-primary-600\" size={24} />}
            title="Privacy Focused"
            description="We value your privacy and never store or share your content or analysis data."
            delay={0.9}
          />
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Try SentimentScope?</h2>
        <p className="text-white/80 mb-6 max-w-xl mx-auto">
          Start analyzing your content today and gain valuable insights to improve your engagement.
        </p>
        <button 
          className="px-6 py-3 bg-white text-primary-600 font-medium rounded-lg hover:bg-white/90 transition-colors"
          onClick={() => window.location.href = '/'}
        >
          Get Started Now
        </button>
      </div>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, delay }) => {
  return (
    <motion.div 
      className="card border border-gray-100 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

export default AboutPage;