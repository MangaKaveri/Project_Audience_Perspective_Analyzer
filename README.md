# 🎯 Audience Perspective Analyser

**Audience Perspective Analyser** is a sentiment analysis system designed to examine and generalize audience feelings to gain insights into their responses, emotions, tendencies, and concerns.  

Using the YouTube API, it retrieves comments (including emojis), performs sentiment classification with NLP algorithms (NLTK + VADER), and generates feedback reports in PDF format. This helps content creators receive actionable feedback while enabling platform managers to design better engagement strategies.

---

## 🛠️ Technology Stack

- **Frontend:** React, TypeScript, Tailwind CSS, Vite  
- **Backend:** FastAPI (Python), Uvicorn  
- **NLP:** NLTK, VADER  

---
## 📋 Requirements

### Backend
- Python >= 3.10  
- FastAPI  
- Uvicorn  
- NLTK  
- Any additional libraries listed in `requirements.txt`

### Frontend
- Node.js >= 18  
- npm >= 9  
- React  
- Vite  
- Tailwind CSS  
- TypeScript

---

## ⚡ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone https://github.com/your-username/audience-perspective-analyser.git
cd audience-perspective-analyser
```
---
### 2️⃣ Install Dependencies
### Backend 
```bash
cd backend
npm install
```
---
### Frontend
```bash
npm run dev
```
---
### 3️⃣ Configure Vite to Auto-Open Browser

```bash
server: {
  port: 5173,
  open: true
}
```
---
### 4️⃣ VS Code Launch Configuration

```bash
Create .vscode/launch.json:

{
  "version": "0.2.0",
  "compounds": [
    {
      "name": "Run Backend + Frontend",
      "configurations": ["Backend", "Frontend"]
    }
  ],
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Backend",
      "cwd": "${workspaceFolder}/backend",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev"],
      "console": "integratedTerminal"
    },
    {
      "type": "node",
      "request": "launch",
      "name": "Frontend",
      "cwd": "${workspaceFolder}",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev"],
      "console": "integratedTerminal"
    }
  ]
}
```
---
### 5️⃣ Run Project in One Click

Open Run and Debug panel (Ctrl+Shift+D)

Select “Run Backend + Frontend”

Click play

Backend runs in terminal 1

Frontend runs in terminal 2 and automatically opens in browser

---
### ✅ Now you have:

Backend running via npm run dev

Frontend running via Vite and auto-opens in browser

One-click launch in VS Code for both servers

---
### ⚡ Features

> Fetch and analyze YouTube comments in text and emojis

> Classify comments as positive, negative, or neutral

> Generate PDF reports for feedback analysis

> Customizable number of comments to analyze

---
## 📷 Usage / Demo
### DASHBOARD
<img width="1871" height="995" alt="Screenshot 2025-09-30 123759" src="https://github.com/user-attachments/assets/2c0edf7d-fd04-4627-845c-b77ed99dfd99" />

### RESULTS

<img width="1860" height="880" alt="Screenshot 2025-09-30 123911" src="https://github.com/user-attachments/assets/cf51d27b-0afe-4ad3-b7b4-e01a54dafaa9" />

<img width="1852" height="867" alt="Screenshot 2025-09-30 123941" src="https://github.com/user-attachments/assets/1155b122-35d3-4ddb-b744-b3d981e5250f" />

<img width="1536" height="562" alt="Screenshot 2025-09-30 124002" src="https://github.com/user-attachments/assets/2e46655a-7688-48fe-af4d-5afb8a366609" />

<img width="1754" height="806" alt="Screenshot 2025-09-30 124042" src="https://github.com/user-attachments/assets/509a87d3-8d20-49f9-b675-35275f4e9637" />



### 📂 Project Structure
```bash
project-folder/
├── backend/         # Backend FastAPI server
├── frontend/        # Frontend React + Vite project
├── docs/            # Documentation
├── tests/           # Test files
└── README.md        # Project documentation
```
---
## 🤝 Contributing
Contributions are welcome! Please fork the repo, create a branch, and submit a pull request.

