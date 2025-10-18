import { useState } from 'react';
import './App.css';

function Square({ value, onSquareClick, isWinning }) {
  return (
    <button 
      className={`square ${isWinning ? 'winning' : ''}`} 
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares, i);
  }

  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const winningLine = winnerInfo ? winnerInfo.line : [];
  
  let status;
  if (winner) {
    status = '🎉 Winner: ' + winner;
  } else if (squares.every(square => square)) {
    status = '🤝 Draw!';
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  const rows = [];
  for (let row = 0; row < 3; row++) {
    const cols = [];
    for (let col = 0; col < 3; col++) {
      const index = row * 3 + col;
      cols.push(
        <Square
          key={index}
          value={squares[index]}
          onSquareClick={() => handleClick(index)}
          isWinning={winningLine.includes(index)}
        />
      );
    }
    rows.push(
      <div className="board-row" key={row}>
        {cols}
      </div>
    );
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board">
        {rows}
      </div>
    </>
  );
}

function App() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [moveLocations, setMoveLocations] = useState([null]);
  const [isAscending, setIsAscending] = useState(true);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares, position) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    const nextLocations = [...moveLocations.slice(0, currentMove + 1), position];
    setHistory(nextHistory);
    setMoveLocations(nextLocations);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setMoveLocations([null]);
    setCurrentMove(0);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      const position = moveLocations[move];
      const row = Math.floor(position / 3);
      const col = position % 3;
      description = `Go to move #${move} (${row}, ${col})`;
    } else {
      description = 'Go to game start';
    }
    
    if (move === currentMove) {
      return (
        <li key={move}>
          <span className="current-move">
            {move === 0 ? 'You are at move #0' : `You are at move #${move} (${Math.floor(moveLocations[move] / 3)}, ${moveLocations[move] % 3})`}
          </span>
        </li>
      );
    }
    
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)} className="history-button">
          {description}
        </button>
      </li>
    );
  });

  const sortedMoves = isAscending ? moves : [...moves].reverse();

  function toggleSort() {
    setIsAscending(!isAscending);
  }

  return (
    <div className="App">
      <h1>🎮 Tic-Tac-Toe</h1>
      <div className="game">
        <div className="game-board">
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
          <button onClick={resetGame} className="reset-button">
            🔄 Reset Game
          </button>
        </div>
        <div className="game-info">
          <div className="history-header">
            <h3>📜 History</h3>
            <button onClick={toggleSort} className="sort-button">
              {isAscending ? '⬇️ Descending' : '⬆️ Ascending'}
            </button>
          </div>
          <ol>{sortedMoves}</ol>
        </div>
      </div>
      <footer className="footer">
        21126073 - Pham Nguyen Gia Khiem - 2025
      </footer>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
}

export default App;
