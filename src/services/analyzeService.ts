import { AnalysisResult } from '../types';
import { getMockAnalysis } from './mockData';

const API_URL = 'http://localhost:8000';
const YOUTUBE_API_KEY = 'AIzaSyBj4bjFXqYR2K9rjrS_kbD9DCJ_1B380VQ'; // 🔒 Replace with your actual API key

type Comment = { id: string; text: string };

const analyzeComment = async (text: string) => {
  try {
    const response = await fetch(`${API_URL}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn('Backend analysis failed, using fallback:', error);
    return {
      sentiment:
        text.toLowerCase().includes('good') ||
        text.toLowerCase().includes('great') ||
        text.toLowerCase().includes('love')
          ? 'positive'
          : 'negative',
      themes: ['content', 'quality'],
    };
  }
};

const getYouTubeVideoId = (url: string): string => {
  const match = url.match(
    /(?:v=|\/(?:watch|embed|shorts)\/|youtu\.be\/)([0-9A-Za-z_-]{11})/
  );
  if (!match) throw new Error('Invalid YouTube URL');
  return match[1];
};

const fetchYouTubeComments = async (
  videoId: string,
  maxResults = 100
): Promise<Comment[]> => {
  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/commentThreads?key=${YOUTUBE_API_KEY}&textFormat=plainText&part=snippet&videoId=${videoId}&maxResults=${maxResults}`
  );
  const data = await response.json();

  if (!data.items) throw new Error('No comments found.');

  return data.items.map((item: any, index: number): Comment => ({
    id: `yt-${index}`,
    text: item.snippet.topLevelComment.snippet.textDisplay,
  }));
};

export const analyzeUrl = async (url: string): Promise<AnalysisResult> => {
  try {
    const healthCheck = await fetch(`${API_URL}/health`);
    if (!healthCheck.ok) throw new Error('Backend not available');

    let fetchedComments: Comment[] = [];

    if (url.includes('youtube.com')) {
      const videoId = getYouTubeVideoId(url);
      fetchedComments = await fetchYouTubeComments(videoId);

      // Filter out very short and duplicate comments
      fetchedComments = fetchedComments.filter(
        (c: Comment, index: number, self: Comment[]) =>
          c.text.length > 10 &&
          index === self.findIndex((t: Comment) => t.text === c.text)
      );
    } else {
      throw new Error('Unsupported platform');
    }

    const analyzedComments = await Promise.all(
      fetchedComments.map(async (comment) => {
        try {
          const analysis = await analyzeComment(comment.text);
          return {
            id: comment.id,
            text: comment.text,
            sentiment: analysis.sentiment,
            themes: analysis.themes,
          };
        } catch {
          return {
            id: comment.id,
            text: comment.text,
            sentiment: 'neutral' as const,
            themes: ['content'],
          };
        }
      })
    );

    const totalComments = analyzedComments.length;
    const sentimentCounts = {
      positive: analyzedComments.filter((c) => c.sentiment === 'positive').length,
      negative: analyzedComments.filter((c) => c.sentiment === 'negative').length,
      neutral: analyzedComments.filter((c) => c.sentiment === 'neutral').length,
    };

    const sentimentAnalysis = {
      positive: (sentimentCounts.positive / totalComments) * 100,
      negative: (sentimentCounts.negative / totalComments) * 100,
      neutral: (sentimentCounts.neutral / totalComments) * 100,
    };

    const themeAnalysis = extractThemes(analyzedComments);

    let platform: AnalysisResult['platform'] = 'unknown';
    if (url.includes('instagram.com')) platform = 'instagram';
    else if (url.includes('tiktok.com')) platform = 'tiktok';
    else if (url.includes('youtube.com')) platform = 'youtube';
    else if (url.includes('facebook.com')) platform = 'facebook';
    else if (url.includes('twitter.com')) platform = 'twitter';

    return {
      totalComments,
      sentimentAnalysis,
      themeAnalysis,
      comments: analyzedComments,
      url,
      platform,
    };
  } catch (error) {
    console.warn('Using fallback due to error:', error);
    return getMockAnalysis(url);
  }
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return ['instagram.com', 'facebook.com', 'tiktok.com', 'youtube.com', 'twitter.com'].some((domain) =>
      url.includes(domain)
    );
  } catch {
    return false;
  }
};

const extractThemes = (
  comments: {
    id: string;
    text: string;
    sentiment: 'positive' | 'negative' | 'neutral';
    themes: string[];
  }[]
) => {
  const positiveComments = comments.filter((c) => c.sentiment === 'positive');
  const negativeComments = comments.filter((c) => c.sentiment === 'negative');

  const positiveThemes = calculateThemePercentages(positiveComments);
  const negativeThemes = calculateThemePercentages(negativeComments);

  const positiveThemeNames = new Set(positiveThemes.map(t => t.theme));

  // Filter out themes in negative that are already in positive
  let filteredNegativeThemes = negativeThemes.filter(t => !positiveThemeNames.has(t.theme));

  // Ensure minimum 3 themes per side; fallback if not enough
  const finalPositive = positiveThemes.slice(0, 3);
  const finalNegative =
    filteredNegativeThemes.length >= 3
      ? filteredNegativeThemes.slice(0, 3)
      : negativeThemes.slice(0, 3); // fallback with overlap if needed

  return {
    positive: finalPositive,
    negative: finalNegative,
  };
};





const calculateThemePercentages = (
  comments: {
    id: string;
    text: string;
    sentiment: string;
    themes: string[];
  }[]
) => {
  const themeCounts: Record<string, number> = {};
  comments.forEach((comment) => {
    comment.themes.forEach((theme) => {
      themeCounts[theme] = (themeCounts[theme] || 0) + 1;
    });
  });

  return Object.entries(themeCounts)
    .map(([theme, count]) => ({
      theme,
      count,
      percentage: (count / comments.length) * 100,
    }))
    .sort((a, b) => b.count - a.count);
};



