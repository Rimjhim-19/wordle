# Wordle Mini

A full-stack Wordle-inspired word guessing game built using **React** and **Flask**.

Guess the hidden five-letter word in six attempts. After each guess, the tiles change colour to indicate how close your guess was to the correct word.

## Features

- Random five-letter secret word for every new game.
- Six attempts to guess the correct word.
- Colour-coded feedback:
  - 🟩 Green: Correct letter in the correct position.
  - 🟨 Yellow: Correct letter in the wrong position.
  - ⬛ Grey: Letter is not present in the word.
- Physical keyboard and interactive on-screen keyboard support.
- Keyboard colours update based on previous guesses.
- Input validation for guesses.
- Win and game-over messages.
- Option to restart and play again.
- Responsive user interface.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| JavaScript | Frontend logic |
| CSS | Styling and responsive design |
| Python | Backend logic |
| Flask | REST API |
| Flask-CORS | Frontend-backend communication |

## Project Structure

```text
wordle/
├── backend/
│   ├── app.py
│   ├── words.py
│   ├── answers.txt
│   ├── guesses.txt
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Keyboard.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Python
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Rimjhim-19/wordle.git
cd wordle
```

### 2. Set up the backend

Navigate to the backend folder:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

On Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Start the Flask server:

```bash
python app.py
```

The backend runs at:

`http://localhost:5000`

### 3. Set up the frontend

Open a second terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/new-game` | Creates a new game session |
| POST | `/api/guess` | Submits and evaluates a guess |

## How It Works

1. The React frontend requests a new game from the Flask backend.
2. The backend generates a game session and selects a secret word.
3. The player enters a five-letter guess using the physical or on-screen keyboard.
4. The frontend sends the guess and game ID to the backend.
5. The backend validates the guess and evaluates each letter.
6. The frontend displays the colour-coded feedback.
7. The game ends when the player guesses correctly or runs out of attempts.

## Future Improvements

- Add tile flip animations and keyboard interactions.
- Improve the word dictionary.
- Add game statistics and win streak tracking.
- Add difficulty levels.
- Improve accessibility and mobile experience.

---

**Built as a learning project to explore React, Python backend development, REST APIs, and frontend-backend integration.**