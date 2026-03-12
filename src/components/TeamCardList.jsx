import TeamCard from './TeamCard';

/* TeamCardList component — maps over the teams array and renders a TeamCard for each */
function TeamCardList({ teams, rankMap }) {
  return (
    <div className="team-card-list">
      {teams.map((team) => (
        <TeamCard
          key={team.tid}
          school={team.school}
          name={team.name}
          city={team.city}
          state={team.state}
          rank={rankMap[team.school]}
        />
      ))}
    </div>
  );
}

export default TeamCardList;
