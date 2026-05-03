import { MdHome, MdLiveTv, MdVideoLibrary, MdExplore, MdBookmark } from "react-icons/md";
import "../Components/Css/Watch.css"
const Watch = () => {
  return (
    <div className="container">
      <div className="sidebar">
        <h2 className="title">Video</h2>
        
        <div className="item ">
          <MdHome className="icon" />
          <span>Home</span>
        </div>
        
        <div className="item">
          <MdLiveTv className="icon" />
          <span>Live</span>
        </div>
        
        <div className="item">
          <MdVideoLibrary className="icon" />
          <span>Reels</span>
        </div>
        
        <div className="item">
          <MdExplore className="icon" />
          <span>Explore</span>
        </div>
        
        <div className="item">
          <MdBookmark className="icon" />
          <span>Saved Videos</span>
        </div>
      </div>

      <div className="big-page">
        <div className="header-box">
          <h3>New videos for you - 1</h3>
        </div>

        <div className="post-box">
          <div className="top-row">
            <img src="https://media.licdn.com/dms/image/v2/D4E22AQEWx9BgjbVQRQ/feedshare-shrink_480/B4EZ3iIQVEGYAk-/0/1777615308414?e=1779321600&v=beta&t=VSA0PIdCulyAcInXjSM-ZRfvgtS3MuMjT9O8N9O_d48" alt="" className="pic" />
            <div className="text-info">
              <p className="name">Teesco</p>
              <p className="time">15 april 2026</p>
            </div>
          </div>

          <div className="caption">
            <p>Watch Toheeb build a facebook clone project</p>
          </div>

          <div className="video-area">
            <div className="player">
              <div className="play-btn">▶</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Watch;