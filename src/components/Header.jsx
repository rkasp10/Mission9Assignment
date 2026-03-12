/* Header component — displays site heading and brief description */
function Header() {
  return (
    <header className="site-header">
      <h1>NCAA College Basketball Teams</h1>
      <p>
        Here's the name, mascot, and location of every college basketball team
        in the NCAA.
        <br />
        The top 100 (per ESPN BPI) are shown, with others listed below.
      </p>
    </header>
  );
}

export default Header;
