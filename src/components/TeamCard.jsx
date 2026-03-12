/* TeamCard component — shows a single team's info card with BPI rank if top 100 */
function TeamCard({ school, name, city, state, rank }) {
  const isBYU = school === 'Brigham Young';

  return (
    <div className={`team-card${isBYU ? ' byu-card' : ''}`}>
      {rank && <span className={`bpi-badge${isBYU ? ' byu-badge' : ''}`}>#{rank}</span>}
      <h2>{school}</h2>
      <p>
        <strong>Mascot:</strong> {name}
      </p>
      <p>
        <strong>Location:</strong> {city}, {state}
      </p>
    </div>
  );
}

export default TeamCard;
