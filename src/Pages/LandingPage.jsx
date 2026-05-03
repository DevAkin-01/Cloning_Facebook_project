import React from 'react'
import Header from '../Components/Header'
import SideBar from '../Components/SideBar'
import Post from '../Components/Post'
import RightSide from '../Components/RightSide'
import "../Components/Css/SideBar.css"
const LandingPage = () => {
  return (
    <div className='landingPage_Wrapper'>
      {/* <Header/> */}
        <div className='Landing_grid'>
      <SideBar/>
      <Post/>
      <RightSide/>
        </div>
    </div>
  )
}

export default LandingPage
 