import { useRef, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import '../../styles/FlappyClone.css'
import wingUrl from '../../assets/wing.svg'

// --- Constantes de configuración del juego ---
// Tenerlas acá arriba facilita ajustar la dificultad sin buscar números
// perdidos en medio de la lógica.
const CANVAS_WIDTH = 320
const CANVAS_HEIGHT = 480
const GRAVITY = 0.4 // qué tan rápido acelera la caída del pájaro
const JUMP_FORCE = -7 // impulso hacia arriba al click/tecla (negativo = sube)
const BIRD_RADIUS = 12
const BIRD_X = 60 // el pájaro siempre está fijo en X, lo que se mueve es el escenario
const PIPE_WIDTH = 50
const PIPE_GAP = 130 // espacio vertical libre entre el caño de arriba y el de abajo
const PIPE_SPEED = 2.5
const PIPE_SPAWN_FRAMES = 110 // cada cuántos "frames" aparece un caño nuevo

export const FlappyClone = () => {
  const { t } = useTranslation()

  // Referencia al elemento <canvas> del DOM, para poder dibujar sobre él
  const canvasRef = useRef(null)
  const wingImageRef = useRef(null) //useRef para alas por SVG
  const audioCtxRef = useRef(null)
  const bgmSourceRef = useRef(null)

  // --- Por qué useRef y no useState para la física del juego ---
  // El juego corre a ~60 fotogramas por segundo. Si guardáramos la posición
  // del pájaro con useState, cada frame dispararía un re-render de React.
  // Usando useRef, mutamos estos valores directamente sin pedirle nada a
  // React en cada frame: solo actualizamos el estado real de React (los
  // "status" de abajo) cuando algo que el usuario necesita VER cambia
  // (el puntaje, o que el juego terminó).
  const birdY = useRef(CANVAS_HEIGHT / 2)
  const birdVelocity = useRef(0)
  const pipes = useRef([]) // array de { x, gapY }
  const frameCount = useRef(0)
  const animationFrameId = useRef(null)
  const [bestScore, setBestScore] = useState(() => {
    try {
      const saved = localStorage.getItem('flappySnitch.best')
      return saved ? parseInt(saved, 10) : 0
    } catch {
      return 0
    }
  })

  // Estos sí son useState porque afectan lo que se renderiza en JSX
  // (el mensaje de "Game Over", el puntaje en pantalla, etc.)
  const [score, setScore] = useState(0)
  const [status, setStatus] = useState('ready') // 'ready' | 'playing' | 'gameover'

  // Iniciar contexto de audio para los efectos de sonido
  function initAudio() {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (
        window.AudioContext || window.webkitAudioContext
      )()
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume()
    }
    return audioCtxRef.current
  }

  // Iniciar música de fondo
  function startBackgroundMusic() {
    const ctx = audioCtxRef.current
    if (!ctx || bgmSourceRef.current) return // Si ya está sonando, no hacemos nada

    const duration = 4 // segundos de melodía antes de repetir
    const sampleRate = ctx.sampleRate
    const buffer = ctx.createBuffer(1, sampleRate * duration, sampleRate)
    const data = buffer.getChannelData(0)

    // Melodía simple en frecuencias (Do, Mi, Sol, etc.)
    const notes = [261.63, 329.63, 392.0, 329.63, 261.63, 392.0, 523.25, 392.0]
    const noteDuration = duration / notes.length // duración de cada nota en segundos
    const samplesPerNote = Math.floor(sampleRate * noteDuration)

    for (let i = 0; i < data.length; i++) {
      const noteIndex = Math.floor(i / samplesPerNote)
      if (noteIndex >= notes.length) break
      const freq = notes[noteIndex]
      // Genera una onda senoidal suave para cada nota
      data[i] = Math.sin((2 * Math.PI * freq * i) / sampleRate) * 0.1 // 0.1 = volumen bajo
    }

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true // 🔑 Bucle infinito sin cortes
    source.connect(ctx.destination)
    source.start()
    bgmSourceRef.current = source
  }

  /* Funciones de sintetización de sonido (con osciladores) */
  function playJumpSound() {
    // aleteo
    const ctx = audioCtxRef.current
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(440, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08)
    gain.gain.setValueAtTime(0.15, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.08)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.08)
  }

  function playHitSound() {
    // golpe
    const ctx = audioCtxRef.current
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(150, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.15)
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.15)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.15)
  }
  // Hace que el pájaro "salte": le da un impulso negativo en Y
  function flap() {
    if (status === 'gameover') return
    initAudio()
    if (status === 'ready') {
      startBackgroundMusic()
      setStatus('playing')
    }
    playJumpSound()
    birdVelocity.current = JUMP_FORCE
  }

  function resetGame() {
    birdY.current = CANVAS_HEIGHT / 2
    birdVelocity.current = 0
    pipes.current = []
    frameCount.current = 0
    setScore(0)
    setStatus('ready')
  }

  // cargar la imagen del snitch
  useEffect(() => {
    const img = new Image()
    img.src = wingUrl
    img.onload = () => {
      wingImageRef.current = img
    }
  }, [])

  // El game loop principal: se vuelve a ejecutar solo cuando cambia `status`
  // (arranca al pasar a 'playing', se detiene al llegar a 'gameover')
  useEffect(() => {
    if (status !== 'playing') return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    function update() {
      frameCount.current += 1

      // Física simple: la velocidad aumenta por gravedad, y la posición
      // se mueve según esa velocidad (es la típica integración de Euler)
      birdVelocity.current += GRAVITY
      birdY.current += birdVelocity.current

      // Generar un caño nuevo cada PIPE_SPAWN_FRAMES fotogramas
      if (frameCount.current % PIPE_SPAWN_FRAMES === 0) {
        const gapY = Math.random() * (CANVAS_HEIGHT - PIPE_GAP - 100) + 50
        pipes.current.push({ x: CANVAS_WIDTH, gapY, passed: false })
      }

      // Mover los caños hacia la izquierda y descartar los que ya salieron
      // de pantalla (evita que el array crezca para siempre)
      pipes.current = pipes.current
        .map((pipe) => ({ ...pipe, x: pipe.x - PIPE_SPEED }))
        .filter((pipe) => pipe.x + PIPE_WIDTH > 0)

      // Sumar puntos: cuando el caño cruza la posición del pájaro por
      // primera vez, cuenta como "pasado"
      pipes.current.forEach((pipe) => {
        if (!pipe.passed && pipe.x + PIPE_WIDTH < BIRD_X) {
          pipe.passed = true
          setScore((s) => s + 1)
        }
      })

      // --- Detección de colisiones ---
      const hitFloorOrCeiling =
        birdY.current + BIRD_RADIUS > CANVAS_HEIGHT ||
        birdY.current - BIRD_RADIUS < 0

      const hitPipe = pipes.current.some((pipe) => {
        const birdInPipeRange =
          BIRD_X + BIRD_RADIUS > pipe.x &&
          BIRD_X - BIRD_RADIUS < pipe.x + PIPE_WIDTH
        const birdInGap =
          birdY.current - BIRD_RADIUS > pipe.gapY &&
          birdY.current + BIRD_RADIUS < pipe.gapY + PIPE_GAP
        return birdInPipeRange && !birdInGap
      })

      if (hitFloorOrCeiling || hitPipe) {
        playHitSound()
        setStatus('gameover')
        bgmSourceRef.current.stop()
        bgmSourceRef.current = null

        return // no seguimos dibujando este frame, ya terminó
      }

      draw(ctx)
      animationFrameId.current = requestAnimationFrame(update)
    }

    function draw(ctx) {
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

      // --- Fondo: degradado cielo ---
      const skyGradient = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT)
      skyGradient.addColorStop(0, '#87ceeb')
      skyGradient.addColorStop(1, '#c9e9f6')
      ctx.fillStyle = skyGradient
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

      // --- Sol con halo ---
      ctx.beginPath()
      ctx.arc(270, 60, 34, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255, 246, 176, 0.35)'
      ctx.fill()
      ctx.beginPath()
      ctx.arc(270, 60, 24, 0, Math.PI * 2)
      ctx.fillStyle = '#fff6b0'
      ctx.fill()

      // --- Nubes ---
      function drawCloud(x, y) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'
        ;[
          [0, 0, 18],
          [16, -6, 14],
          [-16, -4, 13],
          [30, 2, 11],
        ].forEach(([dx, dy, r]) => {
          ctx.beginPath()
          ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2)
          ctx.fill()
        })
      }
      drawCloud(70, 90)
      drawCloud(220, 140)

      // --- Tubos con textura ---
      pipes.current.forEach((pipe) => {
        drawPipe(ctx, pipe.x, 0, PIPE_WIDTH, pipe.gapY, 'top')
        drawPipe(
          ctx,
          pipe.x,
          pipe.gapY + PIPE_GAP,
          PIPE_WIDTH,
          CANVAS_HEIGHT - (pipe.gapY + PIPE_GAP),
          'bottom',
        )
      })

      // --- Snitch dorada ---
      drawSnitch(ctx, BIRD_X, birdY.current, BIRD_RADIUS, frameCount.current)
    }

    // 🟩 Tubo con degradado cilíndrico, brillo y boca oscura
    function drawPipe(ctx, x, y, w, h, side) {
      if (h <= 0) return

      // Sombra suave para despegar el tubo del fondo
      ctx.save()
      ctx.shadowColor = 'rgba(0, 0, 0, 0.25)'
      ctx.shadowBlur = 6
      ctx.shadowOffsetX = 2
      ctx.shadowOffsetY = 2

      // Cuerpo con degradado horizontal (izq. oscuro → centro claro → der. oscuro)
      const bodyGradient = ctx.createLinearGradient(x, 0, x + w, 0)
      bodyGradient.addColorStop(0, '#1e5e3a')
      bodyGradient.addColorStop(0.35, '#3cb371')
      bodyGradient.addColorStop(0.5, '#5fd68a') // brillo central
      bodyGradient.addColorStop(0.65, '#3cb371')
      bodyGradient.addColorStop(1, '#1e5e3a')
      ctx.fillStyle = bodyGradient
      ctx.fillRect(x, y, w, h)
      ctx.restore()

      // Boca del tubo: banda oscura de 6px en el extremo que da al hueco
      const mouthH = 6
      const mouthY = side === 'top' ? y + h - mouthH : y
      ctx.fillStyle = '#14432a'
      ctx.fillRect(x - 2, mouthY, w + 4, mouthH)

      // Brillo vertical (reflejo de luz) a un lado del tubo
      ctx.fillStyle = 'rgba(255, 255, 255, 0.18)'
      ctx.fillRect(x + w * 0.2, y, 3, h)
    }

    function drawSnitch(ctx, cx, cy, r, frame) {
      // Aleteo: oscila suavemente
      const flap = Math.sin(frame * 0.5) * 0.2

      // --- Alas (detrás del cuerpo) ---
      const wingImage = wingImageRef.current
      if (wingImage) {
        const wingConfigs = [
          // Ala izquierda (espejada): side = -1
          { side: -1, dy: -r * 0.3, scale: 0.06, baseAngle: 0.6 },
          // Ala derecha (normal): side = 1
          { side: 1, dy: -r * 0.3, scale: 0.06, baseAngle: 0.6 },
          // Ala izquierda inferior (espejada)
          // { side: -1, dy: r * 0.7, scale: 0.04, baseAngle: 1.1 },
          // Ala derecha inferior (normal)
          //{ side: 1, dy: r * 0.7, scale: 0.04, baseAngle: 1.1 },
        ]

        wingConfigs.forEach(({ side, dy, scale, baseAngle }) => {
          ctx.save()
          ctx.translate(cx + side * r * 2.5, cy + dy)
          ctx.rotate(side * baseAngle + flap * side)
          ctx.scale(side * scale, scale)
          ctx.drawImage(wingImage, -256, -256, 512, 512)
          ctx.restore()
        })
      }

      // --- Cuerpo esférico con degradado metálico ---
      const bodyGradient = ctx.createRadialGradient(
        cx - r * 0.35,
        cy - r * 0.35,
        r * 0.1,
        cx,
        cy,
        r,
      )
      bodyGradient.addColorStop(0, '#fffbe6')
      bodyGradient.addColorStop(0.35, '#ffe066')
      bodyGradient.addColorStop(0.7, '#e6b800')
      bodyGradient.addColorStop(1, '#8a6d1d')

      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fillStyle = bodyGradient
      ctx.fill()
      ctx.strokeStyle = '#7a5c14'
      ctx.lineWidth = 1.2
      ctx.stroke()

      // --- Brillo superior (opcional, para darle un toque de esfera) ---
      ctx.beginPath()
      ctx.arc(cx - r * 0.3, cy - r * 0.35, r * 0.28, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'
      ctx.fill()
    }

    animationFrameId.current = requestAnimationFrame(update)

    // Limpieza: cancelar el loop si el componente se desmonta o el
    // status cambia (por ejemplo, al llegar a 'gameover'), para no dejar
    // un requestAnimationFrame corriendo de fondo sin sentido
    return () => cancelAnimationFrame(animationFrameId.current)
  }, [status])

  useEffect(() => {
    if (status === 'gameover' && score > bestScore) {
      setBestScore(score)
      try {
        localStorage.setItem('flappySnitch.best', score.toString())
      } catch {
        // localStorage puede fallar (modo privado, cuota llena); ignoramos
      }
    }
  }, [status, score, bestScore])

  return (
    <div className="flappy">
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className="flappy__canvas"
        onClick={flap}
      />

      {status === 'ready' && (
        <p className="flappy__hint">{t('games.flappy.readyHint')}</p>
      )}
      {status === 'gameover' && (
        <div className="flappy__gameover">
          <p>{t('games.flappy.gameover', { score })}</p>
          <button className="flappy__reset" onClick={resetGame}>
            {t('games.flappy.reset')}
          </button>
        </div>
      )}
      <p className="flappy__score">
        {t('games.flappy.score', { score })} ·{' '}
        {t('games.flappy.best', { best: bestScore })}
      </p>
    </div>
  )
}
