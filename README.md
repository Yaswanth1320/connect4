# Connect Four Game 🔴🟡

A modern, interactive Connect Four game built with React, Next.js, and TypeScript. Play the classic strategy game with a sleek interface, sound effects, and comprehensive game statistics.

## 🎮 Features

- **Interactive Gameplay**: Click to drop pieces or use keyboard shortcuts (1-7 keys)
- **Visual Feedback**: Animated piece drops and winning piece highlights
- **Sound Effects**: Audio feedback for moves, wins, and invalid moves
- **Score Tracking**: Persistent game statistics stored in localStorage
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Keyboard Controls**: Full keyboard navigation support
- **Game Statistics**: Track wins, total games, and current game progress

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Yaswanth1320/connect4.git
cd connect4-game
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to play!

## 🎯 How to Play

1. **Objective**: Get four of your pieces in a row (horizontally, vertically, or diagonally)
2. **Taking Turns**: Black pieces go first, then alternate with white pieces
3. **Making Moves**: Click on a column to drop your piece, or use number keys 1-7
4. **Winning**: The first player to get four pieces in a row wins!
5. **Draw**: If the board fills up without a winner, it's a draw

## ⌨️ Keyboard Shortcuts

- **1-7**: Drop piece in corresponding column
- **R**: Reset current game
- **?**: Toggle keyboard shortcuts help

## 🏗️ Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── page.tsx        # Main page component
│   ├── layout.tsx      # App layout
│   └── globals.css     # Global styles
├── components/          # React components
│   ├── Connect4Game.tsx # Main game component
│   ├── GameBoard.tsx   # Game board grid
│   ├── Cell.tsx        # Individual cell component
│   ├── GameStatus.tsx  # Current game status
│   ├── ScoreBoard.tsx  # Score tracking
│   └── Credits.tsx     # Credits component
├── utils/              # Utility functions
│   ├── gameLogic.ts    # Core game logic
│   └── sounds.ts       # Sound management
└── types/              # TypeScript type definitions
    └── game.ts         # Game state types
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Orbitron (headers) & Share Tech Mono (body)
- **State Management**: React Hooks
- **Storage**: localStorage for game statistics

## 🎨 Design Features

- Modern, clean interface with subtle animations
- Responsive grid layout that works on all screen sizes
- Visual feedback for game states (current player, winner, etc.)
- Consistent color scheme with accessibility in mind
- Smooth transitions and hover effects

## 📱 Mobile Support

The game is fully responsive and optimized for mobile devices:
- Touch-friendly interface
- Responsive layout that adapts to screen size
- Mobile-optimized typography and spacing

## 🔧 Development

### Building for Production

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## 🚀 Deployment

This project can be deployed on any platform that supports Next.js:

- **Vercel** (recommended): Connect your GitHub repository for automatic deployments
- **Netlify**: Use the Next.js build command
- **Self-hosted**: Build and serve the static files

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Credits

Built using React & Next.js  
Classic board game reimagined for the web

⭐ [Star this project on GitHub](https://github.com/Yaswanth1320/connect4)  
🔗 [View Repository](https://github.com/Yaswanth1320/connect4)
