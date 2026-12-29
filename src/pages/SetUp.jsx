import { useState } from 'react'
import Player from '../components/Player'
import { useNavigate } from 'react-router-dom'
import '../App.css'

export default function SetUp() {
    const [players, setPlayers] = useState([])
    const navigate = useNavigate()

    function handleAddPlayer(event) {
        event.preventDefault()
        const playerName = event.target.elements['player-name'].value.trim()
        if (playerName) {
        if(players.some(player => player.name.toLowerCase() === playerName.toLowerCase())) {
            alert('Player already exists!')
            return
        }
        if(players.length >= 8) {
            alert('Maximum number of players reached!')
            return
        }
        setPlayers([...players, { name: playerName, score: 0 }])
        event.target.reset()
        }
    }

    function removePlayer(indexToRemove) {
        setPlayers(current =>
        current.filter((_, index) => index !== indexToRemove)
        );
    }
  

  return (
    <>
        <section id="center">
            <h1>Game Night!</h1>
            <div>
                <h2>Set Up Your Game Night</h2>
                <p>Welcome to the Game Night setup page! Here you can add players and prepare for an exciting game night experience.</p>
            </div>
            <button onClick={() => navigate('/game-night/game')}>Start Game</button>
        </section>

        <section id="next-steps">
        <div id="player-add">
            <h2>Add Player</h2>
            <p>To get started, please enter the names of the players who will be participating in the game night.</p>
            <form onSubmit={handleAddPlayer}>
            <label htmlFor="player-name">Player Name:</label>
            <input type="text" id="player-name" name="player-name" />
            <button type="submit" style={{ paddingLeft: '16px', paddingRight: '16px', padding: '8px', marginLeft: '8px' }}>Add Player</button>
            </form>
            <div className="player-list" style={{ display: 'flex',alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: '32px', marginTop: '16px',padding:'16px' }}>
            {players.map((player, index) => (
                <div key={player.id ?? index} className="player-item" style={{ backgroundColor: '#f0f0f0', borderRadius: '8px', height: 'auto',width: '100%', padding: '8px' }}>
                <Player name={player.name} score={player.score} />
                <button onClick={() => removePlayer(index)}>Entfernen</button>
                </div>
            ))}
            </div>
        </div>
        
        </section>
       
    </>
  );
}