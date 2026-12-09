// ChessPiece.jsx — piezas de ajedrez en SVG inline
// Cada pieza es un SVG simple con fill="currentColor", así el color
// se controla desde CSS (blanco o negro) y no hay assets externos.
export const ChessPiece = ({ type, color }) => {
  const className = `chess__piece chess__piece--${color}`

  const pieces = {
    // ♔ Rey: cruz arriba, corona y base
    k: (
      <svg viewBox="0 0 45 45" className={className} aria-hidden="true">
        <path
          d="M22.5 6v6M19.5 9h6M22.5 12c-4 0-7 3-7 7 0 3 2 5 4 6l-2 10h10l-2-10c2-1 4-3 4-6 0-4-3-7-7-7z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M11 38h23M13 34h19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    // ♕ Dama: corona con puntas y base
    q: (
      <svg viewBox="0 0 45 45" className={className} aria-hidden="true">
        <path
          d="M8 15l4 14h21l4-14-7 6-4-11-4 11-4-11-4 11z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M11 34h23M13 38h19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    // ♖ Torre: almenas arriba y base
    r: (
      <svg viewBox="0 0 45 45" className={className} aria-hidden="true">
        <path
          d="M12 10v6h3v-3h4v3h3v-3h4v3h3v-6zM14 16v14h17V16zM11 30h23v4H11zM13 38h19"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
    // ♗ Alfil: mitra con cruz y base
    b: (
      <svg viewBox="0 0 45 45" className={className} aria-hidden="true">
        <path
          d="M22.5 6v3M21 8h3M22.5 11c-4 3-7 8-7 13 0 3 2 5 7 5s7-2 7-5c0-5-3-10-7-13z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M11 34h23M13 38h19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    // ♘ Caballo: perfil de caballo con base
    n: (
      <svg viewBox="0 0 45 45" className={className} aria-hidden="true">
        <path
          d="M22 10c-4 0-8 4-9 8-1 3 1 5 3 4 1 0 1 2 0 4-2 3-4 6-4 8h20c0-6-2-12-5-16-2-3-3-8-5-8z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M11 34h23M13 38h19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    // ♙ Peón: círculo arriba, cuerpo y base
    p: (
      <svg viewBox="0 0 45 45" className={className} aria-hidden="true">
        <circle
          cx="22.5"
          cy="14"
          r="5"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M17 20h11l-2 10h-7z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M11 34h23M13 38h19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  }

  return pieces[type] || null
}
