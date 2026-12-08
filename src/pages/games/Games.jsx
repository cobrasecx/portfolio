import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TicTacToe } from '../../components/container/TicTacToe'
import { FlappyClone } from '../../components/container/FlappyClone'
import { ZenerCards } from '../../components/container/ZenerCards'
import { FortuneCookie } from '../../components/container/FortuneCookie'
import { Chess } from '../../components/container/Chess'
import '../../styles/Games.css'

// Registro de juegos disponibles: cada entrada tiene un id único (lo que
// se guarda en el estado del dropdown) y el componente a renderizar.
// Agregar un juego nuevo en el futuro es simplemente sumar una entrada acá,
// sin tocar el resto de la lógica de la página.
const GAMES = [
  { id: 'tictactoe', labelKey: 'games.list.tictactoe', Component: TicTacToe },
  { id: 'flappy', labelKey: 'games.list.flappy', Component: FlappyClone },
  { id: 'zener', labelKey: 'games.list.zener', Component: ZenerCards },
  { id: 'fortune', labelKey: 'games.list.fortune', Component: FortuneCookie },
  { id: 'chess', labelKey: 'games.list.chess', Component: Chess },
]

export const Games = () => {
  const { t } = useTranslation()
  const [selectedGameId, setSelectedGameId] = useState(GAMES[0].id)

  // Busca en GAMES la entrada cuyo id coincide con la selección actual
  const selectedGame = GAMES.find((game) => game.id === selectedGameId)
  const SelectedComponent = selectedGame.Component

  return (
    <section className="games">
      <h1 className="games__title">{t('games.title')}</h1>

      <select
        className="games__dropdown"
        value={selectedGameId}
        onChange={(e) => setSelectedGameId(e.target.value)}
      >
        {GAMES.map((game) => (
          <option key={game.id} value={game.id}>
            {t(game.labelKey)}
          </option>
        ))}
      </select>

      {/* key={selectedGameId} fuerza a React a desmontar y volver a montar
          el componente al cambiar de juego, en vez de reutilizar la
          instancia anterior — así cada juego siempre arranca "limpio" */}
      <div className="games__board">
        <SelectedComponent key={selectedGameId} />
      </div>
    </section>
  )
}
