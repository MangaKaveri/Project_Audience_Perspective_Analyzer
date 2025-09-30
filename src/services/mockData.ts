import { AnalysisResult, Comment } from '../types';

// Helper function to generate random comments
const generateRandomComments = (count: number): Comment[] => {
  const positiveThemes = [
    'editing',
    'content',
    'creativity',
    'quality',
    'message',
    'acting',
    'authenticity',
    'value',
    'information',
    'style',
  ];
  
  const negativeThemes = [
    'audio',
    'length',
    'pacing',
    'accuracy',
    'behavior',
    'content theme',
    'editing',
    'quality',
    'message',
    'delivery',
  ];
  
  const comments: Comment[] = [];
  
  for (let i = 0; i < count; i++) {
    const isPositive = Math.random() > 0.3; // 70% positive comments
    const id = `comment-${i}`;
    
    let text = '';
    let themes: string[] = [];
    
    if (isPositive) {
      const positiveComments = [
        'Love this content! Keep it up!',
        'This is exactly what I needed to see today.',
        'Your editing skills are amazing!',
        'Such great information, thank you for sharing!',
        'This is so well put together!',
        'Your content always makes my day better.',
        'I\'ve learned so much from your videos!',
        'This is why I follow you. Great stuff!',
        'The quality of your content is unmatched!',
        'You are so authentic and that\'s why I love your content.',
      ];
      
      text = positiveComments[Math.floor(Math.random() * positiveComments.length)];
      
      // Assign 1-3 random themes
      const themeCount = Math.floor(Math.random() * 3) + 1;
      const shuffled = [...positiveThemes].sort(() => 0.5 - Math.random());
      themes = shuffled.slice(0, themeCount);
    } else {
      const negativeComments = [
        'The audio quality could be better.',
        'This content is too long and boring.',
        'I don\'t agree with your message here.',
        'You should fact check before posting.',
        'The editing was choppy and distracting.',
        'This topic has been done to death already.',
        'I expected more from your content.',
        'The pacing of this video was off.',
        'Your point wasn\'t clear at all.',
        'This feels rushed and not well thought out.',
      ];
      
      text = negativeComments[Math.floor(Math.random() * negativeComments.length)];
      
      // Assign 1-3 random themes
      const themeCount = Math.floor(Math.random() * 3) + 1;
      const shuffled = [...negativeThemes].sort(() => 0.5 - Math.random());
      themes = shuffled.slice(0, themeCount);
    }
    
    comments.push({
      id,
      text,
      sentiment: isPositive ? 'positive' : 'negative',
      themes,
    });
  }
  
  return comments;
};

// Calculate sentiment percentages based on comments
const calculateSentimentAnalysis = (comments: Comment[]) => {
  const total = comments.length;
  const positive = comments.filter(c => c.sentiment === 'positive').length;
  const negative = comments.filter(c => c.sentiment === 'negative').length;
  const neutral = comments.filter(c => c.sentiment === 'neutral').length;
  
  return {
    positive: (positive / total) * 100,
    negative: (negative / total) * 100,
    neutral: (neutral / total) * 100,
  };
};

// Extract themes from comments
const extractThemes = (comments: Comment[]) => {
  const positiveComments = comments.filter(c => c.sentiment === 'positive');
  const negativeComments = comments.filter(c => c.sentiment === 'negative');
  
  const positiveThemes = extractThemesFromComments(positiveComments);
  const negativeThemes = extractThemesFromComments(negativeComments);
  
  return {
    positive: positiveThemes,
    negative: negativeThemes,
  };
};

const extractThemesFromComments = (comments: Comment[]) => {
  const themeCounts: Record<string, number> = {};
  
  comments.forEach(comment => {
    comment.themes.forEach(theme => {
      themeCounts[theme] = (themeCounts[theme] || 0) + 1;
    });
  });
  
  const total = comments.length;
  
  return Object.entries(themeCounts)
    .map(([theme, count]) => ({
      theme,
      count,
      percentage: (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count);
};

// Mock function to simulate getting analysis for a URL
export const getMockAnalysis = (url: string): AnalysisResult => {
  const comments = generateRandomComments(Math.floor(Math.random() * 50) + 50); // 50-100 comments
  const sentimentAnalysis = calculateSentimentAnalysis(comments);
  const themeAnalysis = extractThemes(comments);
  
  // Determine platform from URL
  let platform: AnalysisResult['platform'] = 'unknown';
  if (url.includes('instagram.com')) platform = 'instagram';
  else if (url.includes('tiktok.com')) platform = 'tiktok';
  else if (url.includes('youtube.com')) platform = 'youtube';
  else if (url.includes('facebook.com')) platform = 'facebook';
  else if (url.includes('twitter.com')) platform = 'twitter';
  
  return {
    totalComments: comments.length,
    sentimentAnalysis,
    themeAnalysis,
    comments,
    url,
    platform,
  };
};