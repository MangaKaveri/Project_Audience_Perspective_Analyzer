export interface Comment {
  id: string;
  text: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  themes: string[];
}

export interface SentimentAnalysis {
  positive: number;
  negative: number;
  neutral: number;
}

export interface ThemeAnalysis {
  positive: ThemeItem[];
  negative: ThemeItem[];
}

export interface ThemeItem {
  theme: string;
  count: number;
  percentage: number;
}

export interface AnalysisResult {
  totalComments: number;
  sentimentAnalysis: SentimentAnalysis;
  themeAnalysis: ThemeAnalysis;
  comments: Comment[];
  url: string;
  platform: 'instagram' | 'tiktok' | 'youtube' | 'facebook' | 'twitter' | 'unknown';
}