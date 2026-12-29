import { useState } from 'react'
import Player from './components/Player'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [players, setPlayers] = useState([])

  function handleAddPlayer(event) {
    event.preventDefault()
    const playerName = event.target.elements['player-name'].value.trim()
    if (playerName) {
      setPlayers([...players, { name: playerName, score: 0 }])
      event.target.reset()
    }
  }
  
  return (
    <>
      <section id="center">
        <h1>Game Night!</h1>
        <p>Have fun playing games!</p>
      </section>
      
      <div className="ticks"></div>

      <section id="next-steps">
        <div id="player-add">
          <h2>Add Player</h2>
          <form onSubmit={handleAddPlayer}>
            <label htmlFor="player-name">Player Name:</label>
            <input type="text" id="player-name" name="player-name" />
            <button type="submit">Add Player</button>
          </form>
          <div className="player-list">
            {players.map((player, index) => (
              <Player key={index} name={player.name} score={player.score} />
            ))}
          </div>
        </div>
        
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
