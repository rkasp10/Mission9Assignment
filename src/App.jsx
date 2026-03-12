import Header from './components/Header';
import Footer from './components/Footer';
import TeamCardList from './components/TeamCardList';
import teamData from './CollegeBasketballTeams.json';
import './App.css';

/* Schools ranked by ESPN BPI (basically a power rating) */
const bpiRankings = [
  'Duke',
  'Michigan',
  'Arizona',
  'Florida',
  'Houston',
  'Illinois',
  'Iowa State',
  'Gonzaga',
  'Purdue',
  'Connecticut',
  'Louisville',
  'Tennessee',
  'Michigan State',
  'Alabama',
  'Vanderbilt',
  "Saint John's",
  'Nebraska',
  'Texas Tech',
  'Kansas',
  'Arkansas',
  'Brigham Young',
  'Kentucky',
  'Virginia',
  'Wisconsin',
  'UCLA',
  'Auburn',
  "Saint Mary's",
  'Texas A&M',
  'Ohio State',
  'North Carolina',
  'Clemson',
  'Iowa',
  'Georgia',
  'Villanova',
  'Saint Louis',
  'Utah State',
  'North Carolina State',
  'Indiana',
  'Texas',
  'Miami',
  'Oklahoma',
  'SMU',
  'Cincinnati',
  'Missouri',
  'Baylor',
  'VCU',
  'West Virginia',
  'TCU',
  'Santa Clara',
  'Washington',
  'South Florida',
  'Louisana State',
  'Seton Hall',
  'San Diego State',
  'Mississippi',
  'New Mexico',
  'Central Florida',
  'Northwestern',
  'Providence',
  'McNeese State',
  'Wake Forest',
  'Creighton',
  'Tulsa',
  'High Point',
  'Butler',
  'USC',
  'Virginia Tech',
  'Dayton',
  'Akron',
  'Grand Canyon',
  'Minnesota',
  'Oklahoma State',
  'Stanford',
  'George Washington',
  'Marquette',
  'Florida State',
  'Syracuse',
  'Boise State',
  'Mississippi State',
  'Georgetown',
  'California',
  'Northern Iowa',
  'Nevada',
  'George Mason',
  'Colorado State',
  'Kansas State',
  'Wichita State',
  'Notre Dame',
  'Oregon',
  'Miami (OH)',
  'Arizona State',
  'Colorado',
  'South Carolina',
  'Pittsburgh',
  'Xavier',
  'Belmont',
  'Yale',
  'Maryland',
  'DePaul',
  'Illinois State',
];

function App() {
  /* Build a lookup: school name → BPI rank (1-based) */
  const rankMap = {};
  bpiRankings.forEach((school, i) => {
    rankMap[school] = i + 1;
  });

  /* Split teams into ranked (just top 100) and other, then sort each group */
  const rankedTeams = teamData.teams
    .filter((t) => rankMap[t.school])
    .sort((a, b) => rankMap[a.school] - rankMap[b.school]);

  const unrankedTeams = teamData.teams
    .filter((t) => !rankMap[t.school])
    .sort((a, b) => a.school.localeCompare(b.school));

  return (
    <div className="app">
      <Header />

      <h2 className="section-title">Top 100 — ESPN BPI Rankings</h2>
      <TeamCardList teams={rankedTeams} rankMap={rankMap} />

      <h2 className="section-title">Other Teams</h2>
      <TeamCardList teams={unrankedTeams} rankMap={rankMap} />

      <Footer />
    </div>
  );
}

export default App;
