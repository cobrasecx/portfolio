import { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../../styles/FlappyClone.css';

// --- Constantes de configuración del juego ---
// Tenerlas acá arriba facilita ajustar la dificultad sin buscar números
// perdidos en medio de la lógica.
const CANVAS_WIDTH = 320;
const CANVAS_HEIGHT = 480;
const GRAVITY = 0.4;        // qué tan rápido acelera la caída del pájaro
const JUMP_FORCE = -7;      // impulso hacia arriba al click/tecla (negativo = sube)
const BIRD_RADIUS = 12;
const BIRD_X = 60;          // el pájaro siempre está fijo en X, lo que se mueve es el escenario
const PIPE_WIDTH = 50;
const PIPE_GAP = 130;       // espacio vertical libre entre el caño de arriba y el de abajo
const PIPE_SPEED = 2.5;
const PIPE_SPAWN_FRAMES = 110; // cada cuántos "frames" aparece un caño nuevo

export const FlappyClone = () => {
  const { t } = useTranslation();

  // Referencia al elemento <canvas> del DOM, para poder dibujar sobre él
  const canvasRef = useRef(null);

  // --- Por qué useRef y no useState para la física del juego ---
  // El juego corre a ~60 fotogramas por segundo. Si guardáramos la posición
  // del pájaro con useState, cada frame dispararía un re-render de React.
  // Usando useRef, mutamos estos valores directamente sin pedirle nada a
  // React en cada frame: solo actualizamos el estado real de React (los
  // "status" de abajo) cuando algo que el usuario necesita VER cambia
  // (el puntaje, o que el juego terminó).
  const birdY = useRef(CANVAS_HEIGHT / 2);
  const birdVelocity = useRef(0);
  const pipes = useRef([]); // array de { x, gapY }
  const frameCount = useRef(0);
  const animationFrameId = useRef(null);

  // Estos sí son useState porque afectan lo que se renderiza en JSX
  // (el mensaje de "Game Over", el puntaje en pantalla, etc.)
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState('ready'); // 'ready' | 'playing' | 'gameover'

  // Hace que el pájaro "salte": le da un impulso negativo en Y
  function flap() {
    if (status === 'gameover') return;
    if (status === 'ready') setStatus('playing');
    birdVelocity.current = JUMP_FORCE;
  }

  function resetGame() {
    birdY.current = CANVAS_HEIGHT / 2;
    birdVelocity.current = 0;
    pipes.current = [];
    frameCount.current = 0;
    setScore(0);
    setStatus('ready');
  }

  // El game loop principal: se vuelve a ejecutar solo cuando cambia `status`
  // (arranca al pasar a 'playing', se detiene al llegar a 'gameover')
  useEffect(() => {
    if (status !== 'playing') return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    function update() {
      frameCount.current += 1;

      // Física simple: la velocidad aumenta por gravedad, y la posición
      // se mueve según esa velocidad (es la típica integración de Euler)
      birdVelocity.current += GRAVITY;
      birdY.current += birdVelocity.current;

      // Generar un caño nuevo cada PIPE_SPAWN_FRAMES fotogramas
      if (frameCount.current % PIPE_SPAWN_FRAMES === 0) {
        const gapY = Math.random() * (CANVAS_HEIGHT - PIPE_GAP - 100) + 50;
        pipes.current.push({ x: CANVAS_WIDTH, gapY, passed: false });
      }

      // Mover los caños hacia la izquierda y descartar los que ya salieron
      // de pantalla (evita que el array crezca para siempre)
      pipes.current = pipes.current
        .map((pipe) => ({ ...pipe, x: pipe.x - PIPE_SPEED }))
        .filter((pipe) => pipe.x + PIPE_WIDTH > 0);

      // Sumar puntos: cuando el caño cruza la posición del pájaro por
      // primera vez, cuenta como "pasado"
      pipes.current.forEach((pipe) => {
        if (!pipe.passed && pipe.x + PIPE_WIDTH < BIRD_X) {
          pipe.passed = true;
          setScore((s) => s + 1);
        }
      });

      // --- Detección de colisiones ---
      const hitFloorOrCeiling =
        birdY.current + BIRD_RADIUS > CANVAS_HEIGHT || birdY.current - BIRD_RADIUS < 0;

      const hitPipe = pipes.current.some((pipe) => {
        const birdInPipeRange =
          BIRD_X + BIRD_RADIUS > pipe.x && BIRD_X - BIRD_RADIUS < pipe.x + PIPE_WIDTH;
        const birdInGap =
          birdY.current - BIRD_RADIUS > pipe.gapY &&
          birdY.current + BIRD_RADIUS < pipe.gapY + PIPE_GAP;
        return birdInPipeRange && !birdInGap;
      });

      if (hitFloorOrCeiling || hitPipe) {
        setStatus('gameover');
        return; // no seguimos dibujando este frame, ya terminó
      }

      draw(ctx);
      animationFrameId.current = requestAnimationFrame(update);
    }

    function draw(ctx) {
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Pájaro (círculo simple, sin sprites: liviano y rápido de renderizar)
      ctx.fillStyle = '#ffd700'; // dorado, en línea con el resto del portfolio
      ctx.beginPath();
      ctx.arc(BIRD_X, birdY.current, BIRD_RADIUS, 0, Math.PI * 2);
      ctx.fill();

      // Caños
      ctx.fillStyle = '#2e8b57';
      pipes.current.forEach((pipe) => {
        ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.gapY); // caño de arriba
        ctx.fillRect(
          pipe.x,
          pipe.gapY + PIPE_GAP,
          PIPE_WIDTH,
          CANVAS_HEIGHT - (pipe.gapY + PIPE_GAP)
        ); // caño de abajo
      });
    }

    animationFrameId.current = requestAnimationFrame(update);

    // Limpieza: cancelar el loop si el componente se desmonta o el
    // status cambia (por ejemplo, al llegar a 'gameover'), para no dejar
    // un requestAnimationFrame corriendo de fondo sin sentido
    return () => cancelAnimationFrame(animationFrameId.current);
  }, [status]);

  return (
    <div className="flappy">
      <p className="flappy__score">{t('games.flappy.score', { score })}</p>

      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className="flappy__canvas"
        onClick={flap}
      />

      {status === 'ready' && <p className="flappy__hint">{t('games.flappy.readyHint')}</p>}
      {status === 'gameover' && (
        <div className="flappy__gameover">
          <p>{t('games.flappy.gameover', { score })}</p>
          <button className="flappy__reset" onClick={resetGame}>
            {t('games.flappy.reset')}
          </button>
        </div>
      )}
    </div>
  );
}
