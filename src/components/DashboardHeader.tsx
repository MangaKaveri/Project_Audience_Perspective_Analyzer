import React from 'react';
import { motion } from 'framer-motion';
import { Download, Share2 } from 'lucide-react';
import { AnalysisResult } from '../types';

interface DashboardHeaderProps {
  result: AnalysisResult;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ result }) => {
  const { platform, url, totalComments, sentimentAnalysis } = result;
  
  // Get platform icon
  const getPlatformIcon = () => {
    switch (platform) {
      case 'instagram':
        return '📸';
      case 'tiktok':
        return '🎵';
      case 'youtube':
        return '📹';
      case 'facebook':
        return '👥';
      case 'twitter':
        return '🐦';
      default:
        return '🔗';
    }
  };
  
  // Format platform name
  const getPlatformName = () => {
    switch (platform) {
      case 'instagram':
        return 'Instagram';
      case 'tiktok':
        return 'TikTok';
      case 'youtube':
        return 'YouTube';
      case 'facebook':
        return 'Facebook';
      case 'twitter':
        return 'Twitter';
      default:
        return 'Unknown';
    }
  };
  
  const positivePercentage = Math.round(sentimentAnalysis.positive);
  
  // Determine the sentiment status
  const getSentimentStatus = () => {
    if (positivePercentage >= 80) return 'Excellent';
    if (positivePercentage >= 60) return 'Good';
    if (positivePercentage >= 40) return 'Mixed';
    if (positivePercentage >= 20) return 'Concerning';
    return 'Poor';
  };
  
  // Get color class based on sentiment
  const getSentimentColor = () => {
    if (positivePercentage >= 80) return 'text-success-500';
    if (positivePercentage >= 60) return 'text-success-700';
    if (positivePercentage >= 40) return 'text-warning-500';
    if (positivePercentage >= 20) return 'text-error-700';
    return 'text-error-500';
  };

  return (
    <motion.div 
      className="card-glass mb-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="flex flex-col md:flex-row justify-between">
        <div className="mb-4 md:mb-0">
          <div className="flex items-center mb-2">
            <span className="text-2xl mr-2">{getPlatformIcon()}</span>
            <h1 className="text-xl md:text-2xl font-bold">{getPlatformName()} Post Analysis</h1>
          </div>
          
          <div className="mb-4">
            <a 
              href={url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-primary-600 hover:underline text-sm truncate block"
            >
              {url}
            </a>
          </div>
          
          <div className="flex items-center space-x-6">
            <div>
              <p className="text-sm text-gray-500">Comments</p>
              <p className="text-xl font-bold">{totalComments}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-500">Sentiment</p>
              <p className={`text-xl font-bold ${getSentimentColor()}`}>
                {getSentimentStatus()}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="btn-outline flex items-center justify-center">
            <Download size={18} className="mr-2" />
            Export Report
          </button>
          <button className="btn-primary flex items-center justify-center">
            <Share2 size={18} className="mr-2" />
            Share Results
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardHeader;