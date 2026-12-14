// useAudio.js — hook reutilizable para efectos de sonido con Web Audio API
// Encapsula el AudioContext y expone funciones para reproducir tonos sintetizados.
// No usa archivos externos: todo se genera con osciladores, así que es ligero.
import { useRef, useCallback, useEffect } from 'react'

export function useAudio() {
  const audioCtxRef = useRef(null)
  const samplesRef = useRef({}) // { card: AudioBuffer, chess: AudioBuffer, cookie: AudioBuffer }
  const bgmBufferRef = useRef(null) // 🔑 buffer de la música de fondo
  const bgmSourceRef = useRef(null) // 🔑 fuente activa de la música
  const bgmGainRef = useRef(null) // 🔑 gain para el fade

  useEffect(() => {
    const loadAll = async () => {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (
          window.AudioContext || window.webkitAudioContext
        )()
      }
      const ctx = audioCtxRef.current
      const paths = {
        card: `${import.meta.env.BASE_URL}sounds/flip-card.wav`,
        chess: `${import.meta.env.BASE_URL}sounds/chess-move.wav`,
        cookie: `${import.meta.env.BASE_URL}sounds/crack-cookie.wav`,
      }

      await Promise.all(
        Object.entries(paths).map(async ([name, path]) => {
          try {
            const response = await fetch(path)
            if (!response.ok) throw new Error(`HTTP ${response.status}`)
            const arrayBuffer = await response.arrayBuffer()
            const audioBuffer = await ctx.decodeAudioData(arrayBuffer)
            samplesRef.current[name] = audioBuffer
            console.log(`[useAudio] Sample "${name}" cargado OK`)
          } catch (error) {
            console.warn(`[useAudio] Error cargando "${name}":`, error)
          }
        }),
      )
    }
    loadAll()
  }, [])

  // reproducir sample de sonido (efecto)
  const playSample = useCallback((name) => {
    const ctx = audioCtxRef.current
    const buffer = samplesRef.current[name]
    if (!ctx || !buffer) return false // indica que no pudo reproducir

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.connect(ctx.destination)
    source.start()
    return true
  }, [])

  // crear el contexto si no existe y hacer el resume()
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

  // 🔊 Ruido blanco filtrado: base para sonidos "rugosos" (cartas, galletas, fichas)
  const playNoise = useCallback(
    ({ duration, volume, filterFreq, filterType = 'lowpass' }) => {
      const ctx = audioCtxRef.current
      if (!ctx) return

      // Crear un buffer de ruido blanco
      const bufferSize = ctx.sampleRate * duration
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1 // ruido entre -1 y 1
      }

      const source = ctx.createBufferSource()
      source.buffer = buffer

      // 🔑 Filtro: "colorea" el ruido para que no suene a "ssss" plano
      const filter = ctx.createBiquadFilter()
      filter.type = filterType
      filter.frequency.setValueAtTime(filterFreq, ctx.currentTime)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.0001, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)

      source.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      source.start()
      source.stop(ctx.currentTime + duration)
    },
    [],
  )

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

  // 🃏 Carta Zener: "clic" seco = ruido agudo + tono ascendente corto
  const playCardSound = useCallback(() => {
    if (playSample('card')) return // ✅ sample cargado, reproducido
    playNoise({
      duration: 0.04,
      volume: 0.08,
      filterFreq: 3000,
      filterType: 'highpass',
    })
    playTone({
      type: 'triangle',
      freqStart: 800,
      freqEnd: 1200,
      duration: 0.05,
      volume: 0.08,
    })
  }, [playNoise, playTone, playSample])

  // ♟️ Ficha de ajedrez: "toc" de madera = ruido grave + tono bajo con caída
  const playMoveSound = useCallback(() => {
    if (playSample('chess')) return // ✅ sample cargado, reproducido
    playNoise({
      duration: 0.08,
      volume: 0.12,
      filterFreq: 400,
      filterType: 'lowpass',
    })
    playTone({
      type: 'sine',
      freqStart: 180,
      freqEnd: 80,
      duration: 0.12,
      volume: 0.15,
    })
  }, [playNoise, playTone, playSample])

  // ⭕ Tic-Tac-Toe: "clic" seco (el que ya te gustaba)
  const playMarkSound = useCallback(() => {
    playTone({
      type: 'square',
      freqStart: 500,
      freqEnd: 500,
      duration: 0.05,
      volume: 0.1,
    })
  }, [playTone])

  // 🍪 Galleta: "crujido" = ruido grave + tono descendente
  const playCrackSound = useCallback(() => {
    if (playSample('cookie')) return // ✅ sample cargado, reproducido
    playNoise({
      duration: 0.15,
      volume: 0.18,
      filterFreq: 800,
      filterType: 'lowpass',
    })
    playTone({
      type: 'sawtooth',
      freqStart: 150,
      freqEnd: 40,
      duration: 0.18,
      volume: 0.15,
    })
  }, [playNoise, playTone, playSample])

  // usar el contexto actual, interno
  const getAudioContext = useCallback(() => {
    return initAudio()
  }, [initAudio])

  // PARA LA MÚSICA DE FONDO
  const loadBackgroundMusic = useCallback(async () => {
    const ctx = getAudioContext() // 🔑 usa el mismo contexto
    try {
      const response = await fetch(
        `${import.meta.env.BASE_URL}sounds/S31-Internal Reflection.ogg`,
      )
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const arrayBuffer = await response.arrayBuffer()
      const audioBuffer = await ctx.decodeAudioData(arrayBuffer)
      // Guardar el buffer en una ref para usarlo después
      bgmBufferRef.current = audioBuffer
      console.log('[useAudio] Background music cargado OK')
    } catch (error) {
      console.warn('[useAudio] Error cargando música de fondo:', error)
    }
  }, [getAudioContext])

  const playBackgroundMusic = useCallback(() => {
    const ctx = audioCtxRef.current
    const buffer = bgmBufferRef.current
    if (!ctx || !buffer || bgmSourceRef.current) return

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true // 🔑 loop infinito

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 2) // fade in de 2s

    source.connect(gain)
    gain.connect(ctx.destination)
    source.start()

    bgmSourceRef.current = source
    bgmGainRef.current = gain
  }, [])

  const stopBackgroundMusic = useCallback(() => {
    const ctx = audioCtxRef.current
    const source = bgmSourceRef.current
    const gain = bgmGainRef.current
    if (!ctx || !source || !gain) return

    // Fade out de 1s antes de detener
    gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1)

    setTimeout(() => {
      try {
        source.stop()
      } catch {
        /* ya detenida */
      }
      bgmSourceRef.current = null
      bgmGainRef.current = null
    }, 1100)
  }, [])

  return {
    initAudio,
    playTone,
    playNoise,
    playJumpSound,
    playHitSound,
    playCardSound,
    playMoveSound,
    playMarkSound,
    playCrackSound,
    getAudioContext,
    loadBackgroundMusic,
    playBackgroundMusic,
    stopBackgroundMusic,
  }
}
