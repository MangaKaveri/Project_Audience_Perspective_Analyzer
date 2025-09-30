import React, { useState } from 'react';
import { Comment } from '../types';
import { motion } from 'framer-motion';
import { ThumbsUp, ThumbsDown, Search, Filter } from 'lucide-react';

interface CommentsListProps {
  comments: Comment[];
}

const CommentsList: React.FC<CommentsListProps> = ({ comments }) => {
  const [filter, setFilter] = useState<'all' | 'positive' | 'negative'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredComments = comments.filter(comment => {
    const matchesFilter = 
      filter === 'all' || 
      (filter === 'positive' && comment.sentiment === 'positive') || 
      (filter === 'negative' && comment.sentiment === 'negative');
      
    const matchesSearch = 
      !searchTerm || 
      comment.text.toLowerCase().includes(searchTerm.toLowerCase());
      
    return matchesFilter && matchesSearch;
  });

  return (
    <motion.div 
      className="card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Comments</h2>
        <span className="text-sm text-gray-500">{comments.length} total comments</span>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search comments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        </div>
        
        <div className="sm:w-auto flex items-center space-x-2">
          <Filter size={18} className="text-gray-500" />
          <div className="flex rounded-lg overflow-hidden border border-gray-300">
            <button
              className={`px-3 py-2 text-sm ${
                filter === 'all' 
                  ? 'bg-gray-100 font-medium' 
                  : 'bg-white hover:bg-gray-50'
              }`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`px-3 py-2 text-sm flex items-center ${
                filter === 'positive' 
                  ? 'bg-success-50 text-success-700 font-medium' 
                  : 'bg-white hover:bg-gray-50'
              }`}
              onClick={() => setFilter('positive')}
            >
              <ThumbsUp size={14} className="mr-1" />
              Positive
            </button>
            <button
              className={`px-3 py-2 text-sm flex items-center ${
                filter === 'negative' 
                  ? 'bg-error-50 text-error-700 font-medium' 
                  : 'bg-white hover:bg-gray-50'
              }`}
              onClick={() => setFilter('negative')}
            >
              <ThumbsDown size={14} className="mr-1" />
              Negative
            </button>
          </div>
        </div>
      </div>
      
      {filteredComments.length > 0 ? (
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
          {filteredComments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          No comments match your filters
        </div>
      )}
    </motion.div>
  );
};

interface CommentItemProps {
  comment: Comment;
}

const CommentItem: React.FC<CommentItemProps> = ({ comment }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-start">
        <div className="mr-3 mt-1">
          {comment.sentiment === 'positive' ? (
            <ThumbsUp size={16} className="text-success-500" />
          ) : (
            <ThumbsDown size={16} className="text-error-500" />
          )}
        </div>
        <div className="flex-1">
          <p className="text-gray-800 mb-2">{comment.text}</p>
          <div className="flex flex-wrap gap-2">
            {comment.themes.map((theme, index) => (
              <span 
                key={index} 
                className={`text-xs px-2 py-1 rounded-full ${
                  comment.sentiment === 'positive' 
                    ? 'bg-success-50 text-success-700' 
                    : 'bg-error-50 text-error-700'
                }`}
              >
                {theme}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentsList;