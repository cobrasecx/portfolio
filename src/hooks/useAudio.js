// useAudio.js — hook reutilizable para efectos de sonido con Web Audio API
// Encapsula el AudioContext y expone funciones para reproducir tonos sintetizados.
// No usa archivos externos: todo se genera con osciladores, así que es ligero.
import { useRef, useCallback } from 'react'

export function useAudio() {
  const audioCtxRef = useRef(null)

  // Crea el AudioContext si no existe, y lo reanuda si está suspendido.
  // Debe llamarse SIEMPRE dentro de un evento del usuario (click, tecla),
  // porque los navegadores bloquean el audio hasta la primera interacción.
  const initAudio = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (
        window.AudioContext || window.webkitAudioContext
      )()
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume()
    }
    return audioCtxRef.current
  }, [])

  // Función genérica: sintetiza un tono con un oscilador.
  // - type: 'sine' | 'square' | 'sawtooth' | 'triangle'
  // - freqStart / freqEnd: frecuencia inicial y final (barrido exponencial)
  // - duration: duración en segundos
  // - volume: volumen pico (0 a 1)
  const playTone = useCallback(
    ({ type, freqStart, freqEnd, duration, volume }) => {
      const ctx = audioCtxRef.current
      if (!ctx) return

      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = type
      osc.frequency.setValueAtTime(freqStart, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(
        freqEnd,
        ctx.currentTime + duration,
      )

      gain.gain.setValueAtTime(volume, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + duration)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + duration)
    },
    [],
  )

  // Sonidos específicos, construidos sobre playTone.
  // Añadir un sonido nuevo es una línea más.
  const playJumpSound = useCallback(() => {
    playTone({
      type: 'square',
      freqStart: 440,
      freqEnd: 880,
      duration: 0.08,
      volume: 0.15,
    })
  }, [playTone])

  const playHitSound = useCallback(() => {
    playTone({
      type: 'sawtooth',
      freqStart: 150,
      freqEnd: 30,
      duration: 0.15,
      volume: 0.3,
    })
  }, [playTone])

  const getAudioContext = useCallback(() => {
    return initAudio()
  }, [initAudio])

  return { initAudio, playTone, playJumpSound, playHitSound, getAudioContext }
}
