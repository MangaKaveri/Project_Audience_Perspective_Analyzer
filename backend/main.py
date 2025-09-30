from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import nltk
from nltk.sentiment import SentimentIntensityAnalyzer
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
import re
import uvicorn

# Download required NLTK data
nltk.download('vader_lexicon')
nltk.download('punkt')
nltk.download('stopwords')
print("NLTK data downloaded successfully")

app = FastAPI()

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Comment(BaseModel):
    text: str

class AnalysisResult(BaseModel):
    sentiment: str
    themes: list[str]

sia = SentimentIntensityAnalyzer()

def analyze_sentiment(text: str) -> str:
    score = sia.polarity_scores(text)
    print(f"Text: {text}\nScore: {score}")  # DEBUG

    if score['compound'] >= 0.03:
        return 'positive'
    elif score['compound'] <= -0.03:
        return 'negative'
    else:
        return 'neutral'

def extract_themes(text: str) -> list[str]:
    text = text.lower()
    text = re.sub(r'[^\w\s]', '', text)
    tokens = word_tokenize(text)
    stop_words = set(stopwords.words('english'))
    tokens = [word for word in tokens if word not in stop_words]

    theme_keywords = {
        'quality': ['quality', 'great', 'excellent', 'awesome', 'bad', 'nice', 'superb'],
        'content': ['content', 'video', 'information', 'topic', 'subject', 'stuff'],
        'editing': ['edit', 'editing', 'cuts', 'transitions', 'effect', 'effects'],
        'audio': ['audio', 'sound', 'volume', 'noise', 'voice', 'mic'],
        'visuals': ['visual', 'graphics', 'look', 'appearance', 'color'],
        'pacing': ['pace', 'speed', 'flow', 'timing'],
        'authenticity': ['authentic', 'genuine', 'real', 'fake', 'original'],
        'engagement': ['engaging', 'interesting', 'boring', 'entertaining', 'fun', 'cool'],
    }

    matched_themes = []

    for theme, keywords in theme_keywords.items():
        if any(keyword in tokens for keyword in keywords):
            matched_themes.append(theme)

    if not matched_themes:
        matched_themes.append("content")  # Default fallback theme

    return matched_themes[:3]

@app.post("/analyze")
async def analyze_comment(comment: Comment) -> AnalysisResult:
    try:
        sentiment = analyze_sentiment(comment.text)
        themes = extract_themes(comment.text)
        print(f"Sentiment: {sentiment} | Themes: {themes}")  # DEBUG
        return AnalysisResult(sentiment=sentiment, themes=themes)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health():
    return {"status": "ok"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
