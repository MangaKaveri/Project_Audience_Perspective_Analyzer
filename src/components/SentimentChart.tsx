import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { SentimentAnalysis } from '../types';
import { motion } from 'framer-motion';

interface SentimentChartProps {
  sentimentData: SentimentAnalysis;
}

const SentimentChart: React.FC<SentimentChartProps> = ({ sentimentData }) => {
  const data = [
    { name: 'Positive', value: sentimentData.positive },
    { name: 'Negative', value: sentimentData.negative },
    { name: 'Neutral', value: sentimentData.neutral > 0 ? sentimentData.neutral : 0 },
  ].filter(item => item.value > 0);

  const COLORS = ['#22c55e', '#ef4444', '#94a3b8'];
  
  const formatPercent = (value: number) => `${Math.round(value)}%`;

  return (
    <motion.div 
      className="card h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h2 className="text-xl font-bold mb-4">Sentiment Analysis</h2>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name}: ${formatPercent(percent * 100)}`}
              animationDuration={1000}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatPercent(value as number)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-success-500">
            {formatPercent(sentimentData.positive)}
          </span>
          <span className="text-sm text-gray-600">Positive</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-error-500">
            {formatPercent(sentimentData.negative)}
          </span>
          <span className="text-sm text-gray-600">Negative</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-gray-500">
            {formatPercent(sentimentData.neutral)}
          </span>
          <span className="text-sm text-gray-600">Neutral</span>
        </div>
      </div>
    </motion.div>
  );
};

export default SentimentChart;