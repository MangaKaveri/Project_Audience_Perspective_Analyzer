import React, { useState } from 'react';
import { Link2, Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { validateUrl } from '../services/analyzeService';

interface LinkSubmissionFormProps {
  onSubmit: (url: string) => void;
  isLoading: boolean;
}

const LinkSubmissionForm: React.FC<LinkSubmissionFormProps> = ({ onSubmit, isLoading }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }
    
    if (!validateUrl(url)) {
      setError('Please enter a valid social media URL');
      return;
    }
    
    setError('');
    onSubmit(url);
  };

  return (
    <motion.div
      className="card max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-start mb-8">
        <div className="mr-4 p-3 bg-primary-100 rounded-xl">
          <Link2 className="text-primary-600" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-2">Analyze Your Content</h2>
          <p className="text-gray-600">
            Paste your social media post URL and discover what your audience truly thinks through advanced sentiment analysis.
          </p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
            Social Media URL
          </label>
          <div className="relative">
            <input
              id="url"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.instagram.com/p/..."
              className={`input pr-12 ${error ? 'border-error-300 focus:ring-error-500 focus:border-error-500' : ''}`}
              disabled={isLoading}
            />
            <ArrowRight 
              className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-200 ${
                url ? 'text-primary-600' : 'text-gray-400'
              }`}
              size={20}
            />
          </div>
          {error && (
            <motion.p 
              className="mt-2 text-sm text-error-600"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {error}
            </motion.p>
          )}
          <p className="mt-2 text-sm text-gray-500">
            Supports Instagram and YouTube
          </p>
        </div>
        
        <button 
          type="submit" 
          className="btn-primary w-full flex justify-center items-center group"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 size={20} className="mr-2 animate-spin" />
              Analyzing Comments...
            </>
          ) : (
            <>
              Analyze Comments
              <ArrowRight size={20} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
      
      <div className="mt-8 p-4 bg-primary-50 rounded-xl border border-primary-100">
        <p className="text-sm text-primary-700 text-center">
          Your data is processed securely using advanced Tools models and never shared with third parties.
        </p>
      </div>
    </motion.div>
  );
};

export default LinkSubmissionForm;