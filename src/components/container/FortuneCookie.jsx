import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAudio } from '../../hooks/useAudio'
import '../../styles/FortuneCookie.css'

// Genera `count` números únicos entre 1 y max (el clásico "número de la
// suerte" de la galleta real), ordenados de menor a mayor
function generateLuckyNumbers(count = 6, max = 49) {
  const numbers = new Set()
  while (numbers.size < count) {
    numbers.add(1 + Math.floor(Math.random() * max))
  }
  return [...numbers].sort((a, b) => a - b)
}

export const FortuneCookie = () => {
  const { t } = useTranslation()
  const { initAudio, playCrackSound } = useAudio()

  // Los 3 bancos de fragmentos viven en los JSON de i18n como arrays.
  // returnObjects: true le dice a i18next "devolveme el array tal cual,
  // no un string" (por defecto solo devuelve texto plano)
  const openers = t('games.fortune.openers', { returnObjects: true })
  const middles = t('games.fortune.middles', { returnObjects: true })
  const closers = t('games.fortune.closers', { returnObjects: true })

  const [isCracked, setIsCracked] = useState(false)
  const [fortuneIndices, setFortuneIndices] = useState(null)
  const [luckyNumbers, setLuckyNumbers] = useState([])

  function handleCrack() {
    if (isCracked) return // ya está abierta, hay que pedir una nueva

    setFortuneIndices({
      opener: Math.floor(Math.random() * openers.length),
      middle: Math.floor(Math.random() * middles.length),
      closer: Math.floor(Math.random() * closers.length),
    })
    setLuckyNumbers(generateLuckyNumbers())
    setIsCracked(true)
    initAudio()
    playCrackSound()
  }

  function handleNewCookie() {
    setIsCracked(false)
    setFortuneIndices(null)
    setLuckyNumbers([])
  }

  return (
    <div className="fortune">
      <button
        className={`fortune__cookie ${isCracked ? 'fortune__cookie--cracked' : ''}`}
        onClick={handleCrack}
        disabled={isCracked}
        aria-label={t('games.fortune.crackHint')}
      >
        🥠
      </button>

      {!isCracked && (
        <p className="fortune__hint">{t('games.fortune.crackHint')}</p>
      )}

      {isCracked && (
        <div className="fortune__paper">
          <p className="fortune__text">
            {fortuneIndices &&
              `${openers[fortuneIndices.opener]}${middles[fortuneIndices.middle]}${closers[fortuneIndices.closer]}`}
          </p>
          <p className="fortune__lucky">
            {t('games.fortune.luckyNumbers')}: {luckyNumbers.join(' - ')}
          </p>
          <button className="fortune__reset" onClick={handleNewCookie}>
            {t('games.fortune.newCookie')}
          </button>
        </div>
      )}
    </div>
  )
}
