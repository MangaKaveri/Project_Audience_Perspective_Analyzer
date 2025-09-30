import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, MessageCircle, Brain, TrendingUp, Shield, Zap } from 'lucide-react';
import LinkSubmissionForm from '../components/LinkSubmissionForm';
import { analyzeUrl } from '../services/analyzeService';

const HomePage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (url: string) => {
    setIsLoading(true);
    try {
      console.log('Starting analysis for URL:', url);
      const result = await analyzeUrl(url);
      console.log('Analysis completed:', result);
      localStorage.setItem('analysisResult', JSON.stringify(result));
      navigate('/dashboard');
    } catch (error) {
      console.error('Error analyzing URL:', error);
      alert('Analysis failed. Please try again or check if the URL is valid.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Understand Your Audience Better
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your social media engagement with AI-powered sentiment analysis and actionable insights.
            </p>
          </motion.div>
          
          <LinkSubmissionForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <FeatureCard 
            icon={<Brain className="text-primary-600\" size={24} />}
            title="AI-Powered Analysis"
            description="Advanced machine learning models analyze sentiment with high accuracy."
            delay={0.3}
          />
          <FeatureCard 
            icon={<MessageCircle className="text-primary-600\" size={24} />}
            title="Theme Extraction"
            description="Automatically identify key themes and topics from comments."
            delay={0.4}
          />
          <FeatureCard 
            icon={<BarChart3 className="text-primary-600\" size={24} />}
            title="Visual Insights"
            description="Beautiful, interactive charts to visualize sentiment patterns."
            delay={0.5}
          />
          <FeatureCard 
            icon={<TrendingUp className="text-primary-600\" size={24} />}
            title="Actionable Metrics"
            description="Get clear recommendations to improve engagement."
            delay={0.6}
          />
          <FeatureCard 
            icon={<Zap className="text-primary-600\" size={24} />}
            title="Real-time Processing"
            description="Fast analysis even for posts with thousands of comments."
            delay={0.7}
          />
          <FeatureCard 
            icon={<Shield className="text-primary-600\" size={24} />}
            title="Secure & Private"
            description="Your data is processed securely and never stored."
            delay={0.8}
          />
        </motion.div>
        
        <motion.div 
          className="rounded-3xl overflow-hidden relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600 opacity-90"></div>
          <div className="relative px-8 py-16 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Understand Your Audience Better?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of content creators who use SentimentScope to create more engaging content.
            </p>
            <button 
              className="px-8 py-4 bg-white text-primary-600 rounded-xl font-medium shadow-xl hover:shadow-2xl transition-shadow duration-300 transform hover:scale-105"
              onClick={() => document.getElementById('url')?.focus()}
            >
              Start Analyzing Now
            </button>
          </div>
        </motion.div>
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
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="p-3 bg-primary-50 rounded-xl inline-block mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

export default HomePage;