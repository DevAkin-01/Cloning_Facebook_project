import { MdRssFeed, MdExplore, MdGroups, MdAdd } from "react-icons/md";
import "../Components/Css/Groups.css"
const GroupsPage = () => {
  const joinedGroups = [
    { id: 1, name: "The Curve Africa", lastActive: "Last active 4 hours ago" }
  ];

  return (
    <div className="container">
      <div className="sidebar">
        <h2 className="title">Groups</h2>
        <div className="search-bar">Search groups</div>

        <div className="item active">
          <MdRssFeed className="icon" />
          <span>Your feed</span>
        </div>
        <div className="item">
          <MdExplore className="icon" />
          <span>Discover</span>
        </div>
        <div className="item">
          <MdGroups className="icon" />
          <span>Your groups</span>
        </div>

        <button className="new-group-btn">
          <MdAdd /> Create New Group
        </button>

        <div className="divider"></div>

        <div className="joined-section">
          <div className="joined-header">
            <p className="bold">Groups you've joined</p>
            <p className="blue-link">See all</p>
          </div>

          {joinedGroups.map((group) => (
            <div key={group.id} className="group-card">
              {/* <div className="group-pic"></div> */}
              <img className="group-pic" src="https://media.licdn.com/dms/image/v2/D4E0BAQHNW5OYvg5MAw/company-logo_200_200/company-logo_200_200/0/1704793209298/thecurveafrica_logo?e=1779321600&v=beta&t=I_BVR8WswWQamg1XxwcPSOSzrCYIaBL4wnWIGmQx_QI" alt="" />
              <div className="group-info">
                <p className="group-name">{group.name}</p>
                <p className="group-status">{group.lastActive}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="big-page">
        <div className="post-container">
          <div className="post-top">
            {/* <div className="user-pic"></div> */}
            <img className="user-pic" src="https://media.licdn.com/dms/image/v2/D4E0BAQHNW5OYvg5MAw/company-logo_200_200/company-logo_200_200/0/1704793209298/thecurveafrica_logo?e=1779321600&v=beta&t=I_BVR8WswWQamg1XxwcPSOSzrCYIaBL4wnWIGmQx_QI" alt="" />
            <div className="user-details">
              <p className="user-title">The Curve Africa</p>
              <p className="sub-text">Admin · 16h</p>
            </div>
          </div>

          <div className="post-body">
            <p>Choose the correct answer... See more</p>
            <div className="quiz-image-box">
              <img src="https://media.licdn.com/dms/image/v2/D4E22AQGiKN9iJW0d1Q/feedshare-shrink_800/B4EZ21qZVgJ0Ac-/0/1776869283653?e=1779321600&v=beta&t=zMvk5Bzne-d0yQRkkTttJr0luoLjqAosXwnbUE1b9x8" alt="Quiz Content" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupsPage;