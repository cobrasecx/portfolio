import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useAudio } from '../../hooks/useAudio'
import '../../styles/TicTacToe.css'

// Líneas ganadoras posibles en un tablero 3x3 (índices del array `board`)
// filas, columnas y las 2 diagonales
const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // filas
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // columnas
  [0, 4, 8],
  [2, 4, 6], // diagonales
]

// Probabilidad (0 a 1) de que la máquina juegue su mejor jugada (minimax)
// en vez de una al azar. Cuanto más alta, más difícil el nivel.
// "insane" es 100% minimax: con juego óptimo de ambos lados, el Ta Te Ti
// siempre termina en empate, así que en ese nivel es imposible ganarle.
const DIFFICULTY_SETTINGS = {
  facil: 0.25,
  medio: 0.5,
  dificil: 0.75,
  insane: 1,
}

// Recorre todas las líneas ganadoras posibles y devuelve 'X', 'O' o null
// según si alguna línea está completa con el mismo símbolo
function calculateWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }
  return null
}

// Devuelve los índices de las casillas vacías del tablero
function getEmptyCells(board) {
  return board
    .map((cell, index) => (cell === null ? index : null))
    .filter((index) => index !== null)
}

// Minimax: explora recursivamente todas las partidas posibles y devuelve
// el mejor puntaje alcanzable desde este tablero, más la jugada (move)
// que lo logra. isMaximizing=true => turno de la máquina ('O'), que busca
// el score más ALTO; false => turno humano ('X'), que el algoritmo asume
// que también juega óptimo (busca el score más bajo para sí mismo).
// +1 = gana la máquina, -1 = gana el humano, 0 = empate.
function minimax(board, isMaximizing) {
  const winner = calculateWinner(board)
  if (winner === 'O') return { score: 1 }
  if (winner === 'X') return { score: -1 }

  const emptyCells = getEmptyCells(board)
  if (emptyCells.length === 0) return { score: 0 } // empate

  let bestMove = null
  let bestScore = isMaximizing ? -Infinity : Infinity

  for (const index of emptyCells) {
    const nextBoard = [...board]
    nextBoard[index] = isMaximizing ? 'O' : 'X'

    // Recursión: "si yo juego acá, ¿qué pasa después?" — el resultado
    // depende de cómo responda el otro jugador en el siguiente nivel,
    // por eso se invierte isMaximizing en cada llamada (cambia de turno)
    const { score } = minimax(nextBoard, !isMaximizing)

    const esMejor = isMaximizing ? score > bestScore : score < bestScore
    if (esMejor) {
      bestScore = score
      bestMove = index
    }
  }

  return { score: bestScore, move: bestMove }
}

// Elige la jugada de la máquina según el nivel de dificultad: con
// probabilidad DIFFICULTY_SETTINGS[difficulty] juega la óptima (minimax),
// si no, una casilla al azar entre las vacías
function getMachineMove(board, difficulty) {
  const playsOptimally = Math.random() < DIFFICULTY_SETTINGS[difficulty]

  if (playsOptimally) {
    return minimax(board, true).move
  }

  const emptyCells = getEmptyCells(board)
  return emptyCells[Math.floor(Math.random() * emptyCells.length)]
}

export const TicTacToe = () => {
  const { t } = useTranslation()
  const { initAudio, playMarkSound } = useAudio()

  // El tablero es un array plano de 9 posiciones (null = vacía, 'X' u 'O' = jugada)
  const [board, setBoard] = useState(Array(9).fill(null))
  // Controla a quién le toca jugar (true = humano/'X', false = máquina/'O')
  const [isXTurn, setIsXTurn] = useState(true)
  // Nivel de dificultad de la máquina
  const [difficulty, setDifficulty] = useState('insane')

  const winner = calculateWinner(board)
  // Empate: no hay ganador y ya no quedan casilleros vacíos
  const isDraw = !winner && board.every((cell) => cell !== null)

  function handleCellClick(index) {
    // No permitir jugar si la casilla ya está ocupada, si el juego ya
    // terminó, o si todavía no le toca al humano (le toca a la máquina)
    if (board[index] || winner || !isXTurn) return

    const nextBoard = [...board]
    nextBoard[index] = 'X'
    setBoard(nextBoard)
    initAudio()
    playMarkSound()
    setIsXTurn(false)
  }

  function handleReset() {
    setBoard(Array(9).fill(null))
    setIsXTurn(true)
  }

  function handleDifficultyChange(event) {
    setDifficulty(event.target.value)
    handleReset() // cambiar de nivel a mitad de partida no sería justo
  }

  // Cuando le toca a la máquina ('O') y el juego sigue en curso, calcula
  // su jugada y la aplica tras un pequeño delay (puramente estético: una
  // respuesta instantánea se siente "robótica")
  useEffect(() => {
    if (isXTurn || winner || isDraw) return

    const timeoutId = setTimeout(() => {
      const move = getMachineMove(board, difficulty)
      const nextBoard = [...board]
      nextBoard[move] = 'O'
      setBoard(nextBoard)
      initAudio()
      playMarkSound()
      setIsXTurn(true)
    }, 500)

    return () => clearTimeout(timeoutId) // limpieza si cambia antes de que dispare
  }, [isXTurn, winner, isDraw, board, difficulty, initAudio, playMarkSound])

  // Mensaje de estado dinámico: ganador, empate, o de quién es el turno
  let status
  if (winner) {
    status = t('games.tictactoe.winner', { player: winner })
  } else if (isDraw) {
    status = t('games.tictactoe.draw')
  } else {
    status = t('games.tictactoe.turn', { player: isXTurn ? 'X' : 'O' })
  }

  return (
    <div className="tictactoe">
      <select
        className="tictactoe__difficulty"
        value={difficulty}
        onChange={handleDifficultyChange}
      >
        <option value="easy">{t('games.tictactoe.difficulty.easy')}</option>
        <option value="medium">{t('games.tictactoe.difficulty.medium')}</option>
        <option value="dificult">{t('games.tictactoe.difficulty.hard')}</option>
        <option value="insane">{t('games.tictactoe.difficulty.insane')}</option>
      </select>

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
  )
}
