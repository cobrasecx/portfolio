import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAudio } from '../../hooks/useAudio'
import '../../styles/ZenerCards.css'

const SYMBOLS = ['circle', 'cross', 'waves', 'square', 'star']

// Un ícono SVG simple por símbolo. Usan "currentColor" en vez de un color
// fijo para poder cambiar el color desde el CSS (ej. hover) sin tocar el SVG
const SYMBOL_ICONS = {
  circle: (
    <svg viewBox="0 0 100 100" className="zener__icon">
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
      />
    </svg>
  ),
  cross: (
    <svg viewBox="0 0 100 100" className="zener__icon">
      <line
        x1="50"
        y1="10"
        x2="50"
        y2="90"
        stroke="currentColor"
        strokeWidth="8"
      />
      <line
        x1="10"
        y1="50"
        x2="90"
        y2="50"
        stroke="currentColor"
        strokeWidth="8"
      />
    </svg>
  ),
  waves: (
    <svg viewBox="0 0 100 100" className="zener__icon">
      <path
        d="M10 35 Q 25 15, 40 35 T 70 35 T 100 35"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
      />
      <path
        d="M10 60 Q 25 40, 40 60 T 70 60 T 100 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
      />
      <path
        d="M10 85 Q 25 65, 40 85 T 70 85 T 100 85"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
      />
    </svg>
  ),
  square: (
    <svg viewBox="0 0 100 100" className="zener__icon">
      <rect
        x="15"
        y="15"
        width="70"
        height="70"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
      />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 100 100" className="zener__icon">
      <polygon
        points="50,5 61,38 97,38 68,59 79,92 50,72 21,92 32,59 3,38 39,38"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
      />
    </svg>
  ),
}

// Algoritmo Fisher-Yates: recorre el array de atrás para adelante y en
// cada paso intercambia la posición actual con una posición al azar entre
// las que todavía no se "fijaron". Garantiza que todas las permutaciones
// posibles del mazo sean igual de probables (mezcla sin sesgo)
function shuffleArray(array) {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

// Arma el mazo clásico: 5 copias de cada uno de los 5 símbolos (25 cartas
// en total), ya mezclado
function createShuffledDeck() {
  const orderedDeck = SYMBOLS.flatMap((symbol) => Array(5).fill(symbol))
  return shuffleArray(orderedDeck)
}

export const ZenerCards = () => {
  const { t } = useTranslation()
  const { initAudio, playCardSound } = useAudio()

  // El mazo ya mezclado para esta ronda (array de símbolos, en orden de aparición)
  const [deck, setDeck] = useState(createShuffledDeck)
  // Índice de la carta actual dentro del mazo
  const [currentIndex, setCurrentIndex] = useState(0)
  // Qué símbolo eligió el usuario para la carta actual (null = todavía no eligió)
  const [guess, setGuess] = useState(null)
  // Métricas acumuladas de la ronda completa
  const [stats, setStats] = useState({ correct: 0, total: 0 })

  const isDeckFinished = currentIndex >= deck.length
  const currentCard = isDeckFinished ? null : deck[currentIndex]
  const hasRevealed = guess !== null // ya se reveló el resultado de esta carta

  function handleGuess(symbol) {
    // No permitir re-elegir una vez revelada la carta, ni jugar si ya no quedan cartas
    if (hasRevealed || isDeckFinished) return

    setGuess(symbol)
    setStats((prev) => ({
      correct: prev.correct + (symbol === currentCard ? 1 : 0),
      total: prev.total + 1,
    }))
    initAudio()
    playCardSound()
  }

  function handleNextCard() {
    setCurrentIndex((prev) => prev + 1)
    setGuess(null)
  }

  function handleNewDeck() {
    setDeck(createShuffledDeck())
    setCurrentIndex(0)
    setGuess(null)
    setStats({ correct: 0, total: 0 })
  }

  return (
    <div className="zener">
      <p className="zener__stats">
        {t('games.zener.stats', { correct: stats.correct, total: stats.total })}
      </p>

      {isDeckFinished ? (
        <div className="zener__summary">
          <p>
            {t('games.zener.finished', {
              correct: stats.correct,
              total: stats.total,
            })}
          </p>
          <button className="zener__reset" onClick={handleNewDeck}>
            {t('games.zener.newDeck')}
          </button>
        </div>
      ) : (
        <>
          <div className="zener__card">
            {hasRevealed ? (
              SYMBOL_ICONS[currentCard]
            ) : (
              <span className="zener__back">?</span>
            )}
          </div>

          {hasRevealed && (
            <p
              className={
                guess === currentCard
                  ? 'zener__result--hit'
                  : 'zener__result--miss'
              }
            >
              {guess === currentCard
                ? t('games.zener.hit')
                : t('games.zener.miss', {
                    answer: t(`games.zener.symbols.${currentCard}`),
                  })}
            </p>
          )}

          <div className="zener__options">
            {SYMBOLS.map((symbol) => (
              <button
                key={symbol}
                className="zener__option"
                onClick={() => handleGuess(symbol)}
                disabled={hasRevealed}
                aria-label={t(`games.zener.symbols.${symbol}`)}
              >
                {SYMBOL_ICONS[symbol]}
              </button>
            ))}
          </div>

          {hasRevealed && (
            <button className="zener__next" onClick={handleNextCard}>
              {t('games.zener.next')}
            </button>
          )}
        </>
      )}
    </div>
  )
}
