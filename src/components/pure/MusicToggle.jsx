import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAudio } from '../../hooks/useAudio'

export const MusicToggle = () => {
  const { t } = useTranslation()
  const {
    initAudio,
    playBackgroundMusic,
    stopBackgroundMusic,
    loadBackgroundMusic,
  } = useAudio()
  const [isPlaying, setIsPlaying] = useState(false)

  const handleToggle = async () => {
    initAudio()
    if (isPlaying) {
      stopBackgroundMusic()
      setIsPlaying(false)
    } else {
      await loadBackgroundMusic() // 🔑 espera a que cargue
      playBackgroundMusic()
      setIsPlaying(true)
    }
  }

  return (
    <button
      onClick={handleToggle}
      className="btn btn-sm btn-outline-secondary"
      aria-label={isPlaying ? t('music.pause') : t('music.play')}
      title={isPlaying ? t('music.pause') : t('music.play')}
    >
      <i
        className={`bi ${isPlaying ? 'bi-volume-mute-fill' : 'bi-volume-up-fill'}`}
      ></i>
    </button>
  )
}
