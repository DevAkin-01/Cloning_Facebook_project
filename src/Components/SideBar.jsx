import React from 'react';
import { FaUserFriends, FaHistory, FaBookmark, FaFlag, FaVideo } from 'react-icons/fa';
import { MdGroups, MdStorefront, MdOutlineExpandMore } from 'react-icons/md';
import { SiMeta } from 'react-icons/si';
import './Css/Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar-box">
      <div className="nav-link">
        <span className="nav-icon-wrap">
          {/* <div className="user-dot" /> */}
          <img className='user-dot' src="https://media.licdn.com/dms/image/v2/D4E22AQEWx9BgjbVQRQ/feedshare-shrink_480/B4EZ3iIQVEGYAk-/0/1777615308414?e=1779321600&v=beta&t=VSA0PIdCulyAcInXjSM-ZRfvgtS3MuMjT9O8N9O_d48" alt="" />
        </span>
        <span className="nav-text">Azeez Toheeb</span>
      </div>

      <div className="nav-link">
        <span className="nav-icon-wrap icon-meta">
          <SiMeta />
        </span>
        <span className="nav-text">Meta AI</span>
      </div>

      <div className="nav-link">
        <span className="nav-icon-wrap icon-blue">
          <FaUserFriends />
        </span>
        <span className="nav-text">Friends</span>
      </div>

      <div className="nav-link">
        <span className="nav-icon-wrap icon-yellow">
          <FaFlag />
        </span>
        <span className="nav-text">Pages</span>
      </div>

      <div className="nav-link">
        <span className="nav-icon-wrap icon-blue">
          <FaHistory />
        </span>
        <span className="nav-text">Memories</span>
      </div>

      <div className="nav-link">
        <span className="nav-icon-wrap icon-purple">
          <FaBookmark />
        </span>
        <span className="nav-text">Saved</span>
      </div>

      <div className="nav-link">
        <span className="nav-icon-wrap icon-blue">
          <MdGroups />
        </span>
        <span className="nav-text">Groups</span>
      </div>

      <div className="nav-link">
        <span className="nav-icon-wrap icon-blue">
          <FaVideo />
        </span>
        <span className="nav-text">Video</span>
      </div>

      <div className="nav-link">
        <span className="nav-icon-wrap icon-blue">
          <MdStorefront />
        </span>
        <span className="nav-text">Marketplace</span>
      </div>

      <div className="nav-link">
        <div className="more-icon-bg"><MdOutlineExpandMore /></div>
        <span className="nav-text">See more</span>
      </div>

      <hr className="side-sep" />
    </div>
  );
};

export default Sidebar;