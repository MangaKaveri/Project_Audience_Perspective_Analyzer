import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnalysisResult } from '../types';
import DashboardHeader from '../components/DashboardHeader';
import SentimentChart from '../components/SentimentChart';
import ThemeSummary from '../components/ThemeSummary';
import { motion } from 'framer-motion';
import { Loader2, ThumbsUp, ThumbsDown } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedResult = localStorage.getItem('analysisResult');
    
    if (storedResult) {
      try {
        const parsedResult = JSON.parse(storedResult) as AnalysisResult;
        setResult(parsedResult);
      } catch (error) {
        console.error('Error parsing stored result:', error);
      }
    } else {
      navigate('/');
    }
    
    setLoading(false);
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
        <Loader2 className="animate-spin h-8 w-8 text-primary-600" />
      </div>
    );
  }

  if (!result) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">No Analysis Found</h1>
        <p className="mb-6">Please submit a social media link to analyze comments.</p>
        <button 
          className="btn-primary"
          onClick={() => navigate('/')}
        >
          Go to Homepage
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <DashboardHeader result={result} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <SentimentChart sentimentData={result.sentimentAnalysis} />
        
        <motion.div 
          className="card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-xl font-bold mb-4">Summary</h2>
          <p className="mb-4">
            Based on the analysis of {result.totalComments} comments, your content received{' '}
            <span className="font-semibold text-success-700">
              {Math.round(result.sentimentAnalysis.positive)}% positive
            </span>{' '}
            and{' '}
            <span className="font-semibold text-error-700">
              {Math.round(result.sentimentAnalysis.negative)}% negative
            </span>{' '}
            feedback.
          </p>
          
          <h3 className="font-semibold mb-2">What People Appreciate:</h3>
          <ul className="list-disc pl-5 mb-4">
            {result.themeAnalysis.positive
  .filter(theme => theme.percentage > 5)
  .map((theme, index) => (
    <li key={index} className="mb-1">
      <span className="font-medium capitalize">{theme.theme}</span>: mentioned in {Math.round(theme.percentage)}% of positive comments
    </li>
  ))}

          </ul>
          
          <h3 className="font-semibold mb-2">Areas for Improvement:</h3>
          <ul className="list-disc pl-5">
            {result.themeAnalysis.negative
  .filter(theme => theme.percentage > 5)
  .map((theme, index) => (
    <li key={index} className="mb-1">
      <span className="font-medium capitalize">{theme.theme}</span>: mentioned in {Math.round(theme.percentage)}% of negative comments
    </li>
  ))}

          </ul>
        </motion.div>
      </div>
      
      <ThemeSummary themeAnalysis={result.themeAnalysis} />
      
      <div className="mt-8">
        <motion.div 
          className="card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 className="text-xl font-bold mb-6">Key Points from Comments</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <ThumbsUp className="text-success-500 mr-2" size={20} />
                <h3 className="text-lg font-semibold">Positive Feedback</h3>
              </div>
              <div className="space-y-3">
                {result.comments
                  .filter(comment => comment.sentiment === 'positive')
                  .reduce((acc, comment) => {
                    comment.themes.forEach(theme => {
                      if (!acc.some(item => item.theme === theme)) {
                        acc.push({
                          theme,
                          examples: [comment.text]
                        });
                      } else {
                        const existing = acc.find(item => item.theme === theme);
                        if (existing && existing.examples.length < 2) {
                          existing.examples.push(comment.text);
                        }
                      }
                    });
                    return acc;
                  }, [] as Array<{ theme: string; examples: string[] }>)
                  .map((item, index) => (
                    <div key={index} className="bg-success-50 rounded-lg p-4">
                      <h4 className="font-medium text-success-700 mb-2 capitalize">{item.theme}</h4>
                      <ul className="list-disc pl-5 text-sm text-gray-600">
                        {item.examples.map((example, i) => (
                          <li key={i}>{example}</li>
                        ))}
                      </ul>
                    </div>
                  ))
                }
              </div>
            </div>
            
            <div>
              <div className="flex items-center mb-4">
                <ThumbsDown className="text-error-500 mr-2" size={20} />
                <h3 className="text-lg font-semibold">Areas for Improvement</h3>
              </div>
              <div className="space-y-3">
                {result.comments
                  .filter(comment => comment.sentiment === 'negative')
                  .reduce((acc, comment) => {
                    comment.themes.forEach(theme => {
                      if (!acc.some(item => item.theme === theme)) {
                        acc.push({
                          theme,
                          examples: [comment.text]
                        });
                      } else {
                        const existing = acc.find(item => item.theme === theme);
                        if (existing && existing.examples.length < 2) {
                          existing.examples.push(comment.text);
                        }
                      }
                    });
                    return acc;
                  }, [] as Array<{ theme: string; examples: string[] }>)
                  .map((item, index) => (
                    <div key={index} className="bg-error-50 rounded-lg p-4">
                      <h4 className="font-medium text-error-700 mb-2 capitalize">{item.theme}</h4>
                      <ul className="list-disc pl-5 text-sm text-gray-600">
                        {item.examples.map((example, i) => (
                          <li key={i}>{example}</li>
                        ))}
                      </ul>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;