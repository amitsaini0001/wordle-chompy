# 🎮 Chompy Wordle

A fun and engaging Wordle game built for [Chompy AI](https://chompyai.com) using Next.js and React.

<img src="./public/chompy-transparent.png" width="100px">

## 🌟 Features

- **Classic Wordle Gameplay**: Guess the 5-letter word in 5 attempts
- **Real-time Feedback**: Visual indicators for correct letters, wrong positions, and incorrect letters
- **Interactive Virtual Keyboard**: Click or use your physical keyboard to play
- **Timer**: Track how long it takes you to solve each puzzle
- **Game Reset**: Start a new game anytime with a fresh random word
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Huge Word Bank**: Over 2,300 five-letter words to keep the game challenging

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wordle-chompy
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to start playing!

## 🎯 How to Play

1. **Objective**: Guess the hidden 5-letter word in 5 attempts or fewer
2. **Making Guesses**: Type or click letters to form your guess, then press Enter
3. **Color Feedback**:
   - 🟢 **Green**: Letter is correct and in the right position
   - 🟡 **Yellow**: Letter is in the word but in the wrong position
   - 🔴 **Red**: Letter is not in the word at all
4. **Winning**: Guess the word correctly to win!
5. **Reset**: Click the "Reset" button to start a new game with a different word

## 🛠️ Tech Stack

- **Frontend**: React 19, Next.js 15
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript
- **Build Tool**: Turbopack
- **Utilities**: Lodash

## 📁 Project Structure

```
wordle-chompy/
├── app/
│   ├── page.tsx          # Main game component
│   ├── wordleData.ts     # Word bank with 2,300+ words
│   ├── layout.tsx        # App layout
│   ├── globals.css       # Global styles
│   └── favicon.ico       # App icon
├── public/
│   ├── chompy-transparent.png
│   └── chompy-with-text.png
├── package.json
└── README.md
```

## 🎨 Game Components

- **Game Board**: 5x5 grid showing current and previous guesses
- **Virtual Keyboard**: Interactive QWERTY keyboard with color-coded feedback
- **Timer**: Real-time game duration tracker
- **Status Bar**: Shows win/lose status and reset functionality
- **Word Blocks**: Individual letter tiles with visual feedback

## 🏗️ Development

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Key Features Implementation

- **Keyboard Input**: Supports both physical keyboard and virtual keyboard
- **Game State Management**: React hooks for managing guesses, game status, and letter states
- **Word Validation**: Each guess must be exactly 5 letters
- **Random Word Selection**: Uses Lodash to randomly select from the word bank
- **Responsive UI**: Tailwind CSS classes for mobile-first design

## 🎯 Game Logic

The game implements classic Wordle rules:
- 5 attempts to guess a 5-letter word
- Real-time feedback after each guess
- Letter tracking (correct, wrong position, incorrect)
- Win condition: correct word guessed
- Lose condition: 5 incorrect guesses

## 🤝 Contributing

This is a fun project for Chompy AI. Feel free to suggest improvements or report issues!

## 📧 Contact

For questions about this project or Chompy AI, visit [https://chompyai.com](https://chompyai.com)

---

Made with ❤️ for Chompy AI
