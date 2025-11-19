import React from 'react'
import Radnon from '../assets/Frame 10.png'
import './Header.css'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div>
      <div className='nav-container'>
        <img src={Radnon} alt="" />
        <div className='middle-nav'>
            <a href="#Homepage">Home</a>
            <a href="#Featuredpage">Featured billboards</a>
            <a href="#Howitworks">How it works</a>
        </div>
        <div className='right-nav'>
        <Link to="/login">Login</Link>
        <button className='create-account-btn'>Create account</button>
        </div>
      </div>
    </div>
  )
}

export default Header
