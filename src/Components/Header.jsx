import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  MdHome, 
  MdOndemandVideo, 
  MdStorefront, 
  MdGroups, 
  MdSearch 
} from "react-icons/md";
import { 
  IoGameControllerOutline, 
  IoApps, 
  IoChatbubbleEllipses, 
  IoNotifications 
} from "react-icons/io5";
import './Css/Header.css';

const Header = () => {
  return (
    <nav className="header-nav">
      <div className="header-left">
        <div className="fb-logo">f</div>
        <div className="search-container">
          <MdSearch className="search-icon-svg" />
          <input 
            type="text" 
            placeholder="Search Facebook" 
            className="header-search" 
          />
        </div>
      </div>

      <div className="header-center">
        <NavLink to="/home" className={({ isActive }) => isActive ? "nav-tab active" : "nav-tab"}>
          <MdHome />
        </NavLink>
        
        <NavLink to="/watch" className={({ isActive }) => isActive ? "nav-tab active" : "nav-tab"}>
          <MdOndemandVideo />
        </NavLink>
        
        <NavLink to="/marketplace" className={({ isActive }) => isActive ? "nav-tab active" : "nav-tab"}>
          <MdStorefront />
        </NavLink>
        
        <NavLink to="/groups" className={({ isActive }) => isActive ? "nav-tab active" : "nav-tab"}>
          <MdGroups />
        </NavLink>
        
        <NavLink to="/gaming" className={({ isActive }) => isActive ? "nav-tab active" : "nav-tab"}>
          <IoGameControllerOutline />
        </NavLink>
      </div>

      <div className="header-right">
        <div className="circle-btn"><IoApps /></div>
        <div className="circle-btn"><IoChatbubbleEllipses /></div>
        <div className="circle-btn">
          <IoNotifications />
          <span className="badge">6</span>
        </div>
        <div className="profile-pic">
           <img src="image.png" alt="Toheeb" />
        </div>
      </div>
    </nav>
  );
};

export default Header;