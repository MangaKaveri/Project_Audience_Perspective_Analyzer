import React from 'react';
import { ThemeAnalysis, ThemeItem } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

interface ThemeSummaryProps {
  themeAnalysis: ThemeAnalysis;
}

interface ThemeItemProps {
  item: ThemeItem;
  type: 'positive' | 'negative';
}

const ThemeSummary: React.FC<ThemeSummaryProps> = ({ themeAnalysis }) => {
  // Take top 5 themes from each category
  const positiveThemes = themeAnalysis.positive.slice(0, 5);
  const negativeThemes = themeAnalysis.negative.slice(0, 5);

  return (
    <motion.div 
      className="card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h2 className="text-xl font-bold mb-4">Key Themes</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="flex items-center mb-4">
            <ThumbsUp size={20} className="text-success-500 mr-2" />
            <h3 className="text-lg font-semibold">Positive Feedback</h3>
          </div>
          
          {positiveThemes.length > 0 ? (
            <>
              <div className="h-48 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={positiveThemes}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="theme" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${Math.round(value as number)}%`, 'Percentage']} />
                    <Bar 
                      dataKey="percentage" 
                      fill="#22c55e" 
                      name="Percentage" 
                      radius={[4, 4, 0, 0]}
                      animationDuration={1000}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <ul className="space-y-2">
                {positiveThemes.map((item, index) => (
                  <ThemeItemComponent key={index} item={item} type="positive" />
                ))}
              </ul>
            </>
          ) : (
            <p className="text-gray-500">No positive themes found</p>
          )}
        </div>
        
        <div>
          <div className="flex items-center mb-4">
            <ThumbsDown size={20} className="text-error-500 mr-2" />
            <h3 className="text-lg font-semibold">Areas for Improvement</h3>
          </div>
          
          {negativeThemes.length > 0 ? (
            <>
              <div className="h-48 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={negativeThemes}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="theme" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${Math.round(value as number)}%`, 'Percentage']} />
                    <Bar 
                      dataKey="percentage" 
                      fill="#ef4444" 
                      name="Percentage" 
                      radius={[4, 4, 0, 0]}
                      animationDuration={1000}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <ul className="space-y-2">
                {negativeThemes.map((item, index) => (
                  <ThemeItemComponent key={index} item={item} type="negative" />
                ))}
              </ul>
            </>
          ) : (
            <p className="text-gray-500">No negative themes found</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ThemeItemComponent: React.FC<ThemeItemProps> = ({ item, type }) => {
  return (
    <li className="flex items-center justify-between">
      <span className="text-gray-700 capitalize">{item.theme}</span>
      <span className={`badge ${type === 'positive' ? 'badge-positive' : 'badge-negative'}`}>
        {Math.round(item.percentage)}%
      </span>
    </li>
  );
};

export default ThemeSummary;