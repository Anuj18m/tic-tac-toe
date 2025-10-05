import React, { useState } from 'react'
import Board from './Board'
import './index.css'

export default function App() {
  const [score, setScore] = useState({ X: 0, O: 0 })

  const updateScore = (winner) => {
    if (winner === 'X' || winner === 'O') {
      setScore(prev => ({ ...prev, [winner]: prev[winner] + 1 }))
    }
  }

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>
      <Board updateScore={updateScore} />
      <div className="scoreboard">
        <h2>Scoreboard</h2>
        <p>X Wins: {score.X}</p>
        <p>O Wins: {score.O}</p>
      </div>
    </div>
  )
}
