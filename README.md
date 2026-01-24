# 🎮 Tic Tac Toe - Modern React Game

A beautiful, responsive Tic-Tac-Toe game built with **React** + **Vite**.  
Features a clean dark theme, smooth animations, winning state highlights, and persistent scoreboard tracking!

## 🌐 Live Demo

Play now:  
👉 https://tic-tac-toe-algoonerd.vercel.app/

(Deployed on Vercel – fast & free!)

## ✨ Features

- Classic 3×3 Tic-Tac-Toe gameplay (2 players: X vs O)
- Turn indicator showing next player
- **Persistent scoreboard** tracking X and O wins across games
- Animated winning cells highlighted in bright yellow
- Smooth hover effects on cells
- Clean dark theme with rounded corners
- Responsive design (works great on mobile & desktop)
- "Reset" button to start a new game instantly
- Winner announcement display

## 📸 Screenshots

### Gameplay in Progress
![Gameplay](https://raw.githubusercontent.com/Anuj18m/tic-tac-toe/main/screenshots/gameplay.png)

### Winning State with Highlight
![Win State](https://raw.githubusercontent.com/Anuj18m/tic-tac-toe/main/screenshots/win-state.png)

### Mobile View
![Browser View](https://raw.githubusercontent.com/Anuj18m/tic-tac-toe/main/screenshots/mobile-view.png)

> *Screenshots show the scoreboard feature, win detection with yellow highlighting, and the clean UI design*

## 🛠️ Tech Stack

- **React** (hooks-based with useState)
- **Vite** (fast dev server & build tool)
- **CSS** (vanilla – gradients, animations, transitions)
- Deployed on **Vercel**

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Anuj18m/tic-tac-toe.git
   cd tic-tac-toe
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Run in development mode:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

   Open http://localhost:5173 to play!

### Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🎯 How to Play

- Click any empty cell to place your mark (X starts first)
- First to get 3 in a row (horizontal, vertical, diagonal) wins!
- Winning cells are highlighted in bright yellow
- Score is tracked across multiple games
- Click "Reset" to start a new round
- Game detects draws automatically

## 📂 Project Structure

```
tic-tac-toe/
├── src/
│   ├── App.jsx          # Main game logic & UI
│   ├── App.css          # All styles and animations
│   └── main.jsx         # React entry point
├── screenshots/         # Game screenshots
│   ├── gameplay.png
│   ├── win-state.png
│   └── browser-view.png
├── index.html
├── package.json
└── README.md            # ← You are here!
```

## 🔮 Future Ideas / Improvements

- [ ] Confetti celebration animation on win
- [ ] Dark/Light mode toggle
- [ ] Unbeatable AI opponent (Minimax algorithm)
- [ ] Sound effects on moves & wins
- [ ] Move history with undo functionality
- [ ] Custom player names
- [ ] Timer for each turn
- [ ] Online multiplayer mode
- [ ] Theme customization (neon, retro, pastel, etc.)
- [ ] Save game statistics to localStorage

Contributions welcome! Feel free to open issues or PRs.

## 📄 License

MIT License – feel free to use, modify, and share.

---

Made with ❤️ by Anuj  
Last updated: January 2026

### 🌟 If you like this project, give it a star on GitHub!