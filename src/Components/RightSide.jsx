import React from 'react';
import './Css/RightSide.css';

const RightSide = () => {
  return (
    <div className="right-container">
      <p className="title-text">Sponsored</p>
      
      <div className="ad-box">
        <p>Ad hidden - Undo</p>
      </div>
      
      <hr className="divider-line" />
      
      <div className="request-header">
        <p className="title-text">Friend requests</p>
        <span className="see-all-link">See all</span>
      </div>

      <div className="friend-card">
        <div className="friend-img-circle"></div>
        
        <div className="friend-info">
          <p className="friend-name">Eze</p>
          
          <div className="button-group">
            <button className="blue-btn">Confirm</button>
            <button className="gray-btn">Delete</button>
          </div>
        </div>
      </div>
      
      <hr className="divider-line" />
      
      <div className="birthday-section">
         <p className="title-text">Birthdays</p>
         <div className="birthday-row">
            <span>🎁</span>
            <p><b>Mr Eze </b> birthday is today.</p>
         </div>
      </div>
    </div>
  );
};

export default RightSide;
