import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../../styles/TicTacToe.css';

// Líneas ganadoras posibles en un tablero 3x3 (índices del array `board`)
// filas, columnas y las 2 diagonales
const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
  [0, 4, 8], [2, 4, 6],            // diagonales
];

// Recorre todas las líneas ganadoras posibles y devuelve 'X', 'O' o null
// según si alguna línea está completa con el mismo símbolo
function calculateWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

export const TicTacToe = () => {
  const { t } = useTranslation();

  // El tablero es un array plano de 9 posiciones (null = vacía, 'X' u 'O' = jugada)
  const [board, setBoard] = useState(Array(9).fill(null));
  // Controla a quién le toca jugar
  const [isXTurn, setIsXTurn] = useState(true);

  const winner = calculateWinner(board);
  // Empate: no hay ganador y ya no quedan casilleros vacíos
  const isDraw = !winner && board.every((cell) => cell !== null);

  function handleCellClick(index) {
    // No permitir jugar si la casilla ya está ocupada o si el juego ya terminó
    if (board[index] || winner) return;

    const nextBoard = [...board];
    nextBoard[index] = isXTurn ? 'X' : 'O';
    setBoard(nextBoard);
    setIsXTurn(!isXTurn);
  }

  function handleReset() {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  }

  // Mensaje de estado dinámico: ganador, empate, o de quién es el turno
  let status;
  if (winner) {
    status = t('games.tictactoe.winner', { player: winner });
  } else if (isDraw) {
    status = t('games.tictactoe.draw');
  } else {
    status = t('games.tictactoe.turn', { player: isXTurn ? 'X' : 'O' });
  }

  return (
    <div className="tictactoe">
      <p className="tictactoe__status">{status}</p>

      <div className="tictactoe__board">
        {board.map((cell, index) => (
          <button
            key={index}
            className="tictactoe__cell"
            onClick={() => handleCellClick(index)}
            aria-label={`Casillero ${index + 1}`}
          >
            {cell}
          </button>
        ))}
      </div>

      <button className="tictactoe__reset" onClick={handleReset}>
        {t('games.tictactoe.reset')}
      </button>
    </div>
  );
}
