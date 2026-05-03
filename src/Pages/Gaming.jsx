import { MdGamepad, MdNotifications, MdBookmark, MdApps } from "react-icons/md";
import '../Components/Css/Gaming.css'
const Gaming = () => {
  const games = [
    { id: 1, name: "Words With Friends", category: "Word", img: "https://www.gstatic.com/delight/funbox/arcade/thumbnail_baseball.webp" },
    { id: 2, name: "Merge Haven", category: "Merge", img: "https://www.gstatic.com/delight/funbox/arcade/thumbnail_ponyexpress.webp" },
    { id: 3, name: "8 Ball Pool", category: "Sport", img: "https://www.gstatic.com/delight/funbox/arcade/thumbnail_lawson.webp" },
    { id: 4, name: "Chop.io", category: "Battle", img: "https://www.gstatic.com/delight/funbox/arcade/thumbnail_popcorn.webp" }
  ];

  return (
    <div className="container">
      <div className="sidebar">
        <h2 className="title">Games</h2>
        <input type="text" placeholder="search games" className="search-box"/>

        <div className="item active">
          <MdGamepad className="icon" />
          <span>Play games</span>
        </div>
        <div className="item">
          <MdNotifications className="icon" />
          <span>Notifications</span>
        </div>
        <div className="item">
          <MdBookmark className="icon" />
          <span>Save games</span>
        </div>

        <div className="divider"></div>
        <p className="section-label">Categories</p>
        <div className="item"><MdApps className="icon" /><span>All games</span></div>
        <div className="item"><MdApps className="icon" /><span>Action</span></div>
        <div className="item"><MdApps className="icon" /><span>Adventure</span></div>
      </div>

      <div className="big-page">
        <div className="section">
          <div className="section-header">
            <h3>Top picks for you</h3>
          </div>
          <div className="game-grid">
            {games.map((game) => (
              <div key={game.id} className="game-card">
                <img src={game.img} alt={game.name} />
                <div className="game-info">
                  <p className="game-name">{game.name}</p>
                  <p className="game-cat">{game.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="section">
          <div className="section-header">
            <h3>Happening now</h3>
          </div>
          <div className="game-grid">
            {games.map((game) => (
              <div key={game.id + 10} className="game-card">
                <img src={game.img} alt={game.name} />
                <div className="game-info">
                  <p className="game-name">{game.name}</p>
                  <p className="game-cat">{game.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gaming;