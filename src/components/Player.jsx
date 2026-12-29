export default function Player({ name, score }) {
  return (
    <div className="player-card">
      <h3>{name}</h3>
      <p>Score: {score}</p>
    </div>
  )
}