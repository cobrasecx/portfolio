import { useState, useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Chess as ChessEngine } from 'chess.js'
import { ChessPiece } from '../pure/ChessPiece'
import { useAudio } from '../../hooks/useAudio'
import '../../styles/Chess.css'

const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 }
const DIFFICULTY_DEPTH = { easy: 1, medium: 2, hard: 3 }

function evaluateBoard(game) {
  let score = 0
  const board = game.board()
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col]
      if (!piece) continue
      const value = PIECE_VALUES[piece.type] || 0
      const centerBonus = col >= 3 && col <= 4 && row >= 3 && row <= 4 ? 10 : 0
      score +=
        piece.color === 'w' ? value + centerBonus : -(value + centerBonus)
    }
  }
  return score
}

function minimax(game, depth, alpha, beta, isMaximizing) {
  if (depth === 0 || game.isGameOver()) return evaluateBoard(game)
  const moves = game.moves({ verbose: true })

  if (isMaximizing) {
    let maxEval = -Infinity
    for (const move of moves) {
      game.move(move.san)
      const evalScore = minimax(game, depth - 1, alpha, beta, false)
      game.undo()
      maxEval = Math.max(maxEval, evalScore)
      alpha = Math.max(alpha, evalScore)
      if (beta <= alpha) break
    }
    return maxEval
  } else {
    let minEval = Infinity
    for (const move of moves) {
      game.move(move.san)
      const evalScore = minimax(game, depth - 1, alpha, beta, true)
      game.undo()
      minEval = Math.min(minEval, evalScore)
      beta = Math.min(beta, evalScore)
      if (beta <= alpha) break
    }
    return minEval
  }
}

function findBestMove(game, depth) {
  const moves = game.moves({ verbose: true })
  if (moves.length === 0) return null

  let bestMove = null
  let bestValue = game.turn() === 'w' ? -Infinity : Infinity

  for (const move of moves) {
    game.move(move.san)
    const value = minimax(
      game,
      depth - 1,
      -Infinity,
      Infinity,
      game.turn() === 'w',
    )
    game.undo()

    if (game.turn() === 'w' ? value > bestValue : value < bestValue) {
      bestValue = value
      bestMove = move
    }
  }
  return bestMove
}

export const Chess = () => {
  const { t } = useTranslation()
  const [game, setGame] = useState(() => new ChessEngine())
  const [, setFen] = useState(game.fen())
  const [playerColor, setPlayerColor] = useState('w')
  const [difficulty, setDifficulty] = useState('medium')
  const [isThinking, setIsThinking] = useState(false)
  const [gameStarted, setGameStarted] = useState(false)
  const [selectedSquare, setSelectedSquare] = useState(null)
  const [history, setHistory] = useState([])
  const { initAudio, playMoveSound } = useAudio()
  const [copied, setCopied] = useState(false)

  const syncGame = useCallback((newGame) => {
    setGame(newGame)
    setFen(newGame.fen())
  }, [])

  const makeAIMove = useCallback(
    (currentGame) => {
      if (currentGame.isGameOver()) return
      setIsThinking(true)
      setTimeout(() => {
        const depth = DIFFICULTY_DEPTH[difficulty]
        const bestMove = findBestMove(currentGame, depth)
        if (bestMove) {
          const newGame = new ChessEngine(currentGame.fen())
          newGame.move(bestMove.san)
          syncGame(newGame)
          playMoveSound()
          setHistory((prev) => [...prev, bestMove.san])
        }
        setIsThinking(false)
      }, 300)
    },
    [difficulty, syncGame, playMoveSound],
  )

  // 🎯 Casillas destino legales para la pieza seleccionada
  const legalTargets = useMemo(() => {
    if (!selectedSquare || game.isGameOver() || isThinking) return []
    try {
      const moves = game.moves({ square: selectedSquare, verbose: true })
      return moves.map((m) => m.to)
    } catch {
      return []
    }
  }, [selectedSquare, game, isThinking])

  // 🚨 Casilla del rey en jaque (si corresponde)
  const checkedKingSquare = useMemo(() => {
    if (!game.inCheck()) return null
    const turn = game.turn()
    const board = game.board()
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = board[row][col]
        if (piece && piece.type === 'k' && piece.color === turn) {
          return String.fromCharCode(97 + col) + (8 - row)
        }
      }
    }
    return null
  }, [game])

  const handleSquareClick = (square) => {
    if (isThinking || game.isGameOver()) return
    if (game.turn() !== playerColor) return

    if (!selectedSquare) {
      const piece = game.get(square)
      if (piece && piece.color === playerColor) setSelectedSquare(square)
      return
    }

    try {
      const newGame = new ChessEngine(game.fen())
      const move = newGame.move({
        from: selectedSquare,
        to: square,
        promotion: 'q',
      })
      if (move) {
        syncGame(newGame)
        initAudio()
        playMoveSound()
        setSelectedSquare(null)
        setHistory((prev) => [...prev, move.san])
        if (!newGame.isGameOver()) makeAIMove(newGame)
      }
    } catch {
      setSelectedSquare(null)
    }
  }

  const startGame = (color) => {
    const newGame = new ChessEngine()
    setPlayerColor(color)
    syncGame(newGame)
    setSelectedSquare(null)
    setGameStarted(true)
    if (color === 'b') makeAIMove(newGame)
    setHistory([])
  }

  const handleCopyPgn = async () => {
    try {
      // 🔑 Calcular el resultado según el estado del juego
      const result = game.isCheckmate()
        ? game.turn() === 'w'
          ? '0-1' // si es turno de blancas, ganaron las negras
          : '1-0' // si es turno de negras, ganaron las blancas
        : game.isDraw()
          ? '1/2-1/2'
          : '*' // partida en curso
      // 🔑 Construir el PGN desde el historial SAN
      const moves = history
        .map((san, i) => {
          // Numerar solo las jugadas de blancas (índice par)
          const moveNumber = Math.floor(i / 2) + 1
          return i % 2 === 0 ? `${moveNumber}. ${san}` : san
        })
        .join(' ')

      // 🔑 Tags básicos (podés personalizarlos)
      const pgn = `[Event "Portfolio Chess"]
[Site "cobrasecx.github.io"]
[Date "${new Date().toISOString().split('T')[0].replace(/-/g, '.')}"]
[White "${playerColor === 'w' ? 'Player' : 'AI'}"]
[Black "${playerColor === 'w' ? 'AI' : 'Player'}"]
[Result "${result}"]

${moves} ${result}`

      await navigator.clipboard.writeText(pgn)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('No se pudo copiar el PGN:', error)
    }
  }

  const resetGame = () => {
    setGameStarted(false)
    setSelectedSquare(null)
    setIsThinking(false)
    setHistory([])
  }

  const board = game.board()
  const displayBoard =
    playerColor === 'b'
      ? [...board].reverse().map((row) => [...row].reverse())
      : board

  if (!gameStarted) {
    return (
      <div className="chess text-center">
        <p className="mb-3">{t('games.chess.chooseColor')}</p>
        <div className="d-flex justify-content-center gap-2 mb-3">
          <button
            className="btn btn-light border"
            onClick={() => startGame('w')}
          >
            ♔ {t('games.chess.white')}
          </button>
          <button className="btn btn-dark" onClick={() => startGame('b')}>
            ♚ {t('games.chess.black')}
          </button>
        </div>
        <div className="mb-2">
          <label className="form-label small">
            {t('games.chess.difficulty')}
          </label>
          <select
            className="form-select form-select-sm w-auto mx-auto"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="easy">{t('games.chess.levels.easy')}</option>
            <option value="medium">{t('games.chess.levels.medium')}</option>
            <option value="hard">{t('games.chess.levels.hard')}</option>
          </select>
        </div>
      </div>
    )
  }

  const statusText = game.isGameOver()
    ? game.isCheckmate()
      ? t('games.chess.checkmate', {
          winner:
            game.turn() === 'w'
              ? t('games.chess.black')
              : t('games.chess.white'),
        })
      : game.isDraw()
        ? t('games.chess.draw')
        : t('games.chess.gameOver')
    : t('games.chess.turn', {
        color:
          game.turn() === 'w' ? t('games.chess.white') : t('games.chess.black'),
      })

  return (
    <div className="chess">
      <div className="text-center mb-2">
        <strong>{statusText}</strong>
        {game.inCheck() && !game.isGameOver() && (
          <span className="text-danger ms-2">{t('games.chess.check')}</span>
        )}
        {isThinking && (
          <span className="text-muted ms-2">{t('games.chess.thinking')}</span>
        )}
      </div>

      <div className="chess__board mx-auto">
        {displayBoard.map((row, rowIdx) =>
          row.map((piece, colIdx) => {
            const actualRow = playerColor === 'b' ? 7 - rowIdx : rowIdx
            const actualCol = playerColor === 'b' ? 7 - colIdx : colIdx
            const square = String.fromCharCode(97 + actualCol) + (8 - actualRow)
            const isLight = (actualRow + actualCol) % 2 === 0
            const isSelected = selectedSquare === square
            const isLegalTarget = legalTargets.includes(square)
            const isCheckedKing = checkedKingSquare === square

            let bg = isLight ? '#f0d9b5' : '#b58863'
            if (isSelected) bg = '#6c9bd2'
            else if (isCheckedKing) bg = '#e57373'
            else if (isLegalTarget) bg = isLight ? '#cdd7a5' : '#9aa86a'

            return (
              <div
                key={square}
                onClick={() => handleSquareClick(square)}
                className={`chess__square${isLegalTarget ? ' chess__square--target' : ''}`}
                style={{ backgroundColor: bg }}
              >
                {piece && <ChessPiece type={piece.type} color={piece.color} />}
                {isLegalTarget && !piece && <span className="chess__dot" />}
              </div>
            )
          }),
        )}
      </div>

      {history.length > 0 && (
        <div className="chess__history mt-3">
          <div className="d-flex flex-wrap gap-1 justify-content-center">
            {history.map((san, i) => (
              <span key={i} className="badge text-bg-secondary">
                {i % 2 === 0 ? `${Math.floor(i / 2) + 1}. ` : ''}
                {san}
              </span>
            ))}
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className="text-center mt-2">
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={handleCopyPgn}
            disabled={copied}
          >
            <i
              className={`bi ${copied ? 'bi-check-lg' : 'bi-clipboard'} me-1`}
              aria-hidden="true"
            ></i>
            {copied ? t('games.chess.copied') : t('games.chess.copyPgn')}
          </button>
        </div>
      )}

      <div className="text-center mt-3">
        <button className="btn btn-sm btn-outline-light" onClick={resetGame}>
          {t('games.chess.newGame')}
        </button>
      </div>
    </div>
  )
}
