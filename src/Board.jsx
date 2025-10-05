import React, { useState } from 'react'
import Square from './Square'

export default function Board({ updateScore }) {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [winner, setWinner] = useState(null)
  const [winningLine, setWinningLine] = useState([])

  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ]

  const handleClick = (i) => {
    if (squares[i] || winner) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    setSquares(next)

    const res = calculateWinner(next)
    if (res) {
      setWinner(res.winner)
      setWinningLine(res.line)
      updateScore(res.winner)
    } else if (!next.includes(null)) {
      setWinner('Draw')
    } else {
      setXIsNext(!xIsNext)
    }
  }

  const calculateWinner = (sq) => {
    for (const line of lines) {
      const [a,b,c] = line
      if (sq[a] && sq[a] === sq[b] && sq[a] === sq[c]) return { winner: sq[a], line }
    }
    return null
  }

  const resetGame = () => {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
    setWinner(null)
    setWinningLine([])
  }

  return (
    <div className="board-container">
      <div className="status">
        {winner ? (winner === 'Draw' ? "It's a Draw!" : `Winner: ${winner}`) : `Next Player: ${xIsNext ? 'X' : 'O'}`}
      </div>

      <div className="board">
        {squares.map((v,i) => (
          <Square key={i} value={v} onClick={() => handleClick(i)} highlight={winningLine.includes(i)} />
        ))}
      </div>

      <button className="reset-btn" onClick={resetGame}>Reset</button>
    </div>
  )
}
