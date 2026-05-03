import React from 'react';
import { IoVideocam, IoImages, IoHappy } from 'react-icons/io5';
import './Css/Post.css';

const Post = () => {
  const stories = [
    { id: 1, name: "Azeez", img: "https://picsum.photos/200/300?random=1" },
    { id: 2, name: "Toheeb", img: "https://picsum.photos/200/300?random=2" },
    { id: 3, name: "Akinkunmi", img: "https://picsum.photos/200/300?random=3" }
  ];

  return (
    <div className="feed-container">
              <div className="post-box">
        <div className="post-top">
          <img className="user-avatar-small" src="https://media.licdn.com/dms/image/v2/D4E22AQEWx9BgjbVQRQ/feedshare-shrink_480/B4EZ3iIQVEGYAk-/0/1777615308414?e=1779321600&v=beta&t=VSA0PIdCulyAcInXjSM-ZRfvgtS3MuMjT9O8N9O_d48" alt="" />
          <input type="text" placeholder="What's on your mind, Azeez?" />
        </div>
        <hr className="post-sep" />
        <div className="post-actions">
          <div className="action">
            <IoVideocam style={{ color: '#f3425f' }} />
            <span>Live video</span>
          </div>
          <div className="action">
            <IoImages style={{ color: '#45bd62' }} />
            <span>Photo/video</span>
          </div>
          <div className="action">
            <IoHappy style={{ color: '#f7b928' }} />
            <span>Feeling/activity</span>
          </div>
        </div>
      </div>
      <div className="stories-row">
        <div className="story-card create">
          <div className="plus-circle">+</div>
          <p>Create story</p>
        </div>
        {stories.map(s => (
          <div key={s.id} className="story-card" style={{backgroundImage: `url(${s.img})`}}>
            {/* <div className="story-avatar"></div> */}
            <img className='story-avatar' src="https://media.licdn.com/dms/image/v2/D4E22AQEWx9BgjbVQRQ/feedshare-shrink_480/B4EZ3iIQVEGYAk-/0/1777615308414?e=1779321600&v=beta&t=VSA0PIdCulyAcInXjSM-ZRfvgtS3MuMjT9O8N9O_d48" alt="" />
            <p>{s.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Post;