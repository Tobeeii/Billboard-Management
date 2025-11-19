import React from 'react'
import './Logo.css'
import Logos from '../assets/Logos.png'
import Vector from '../assets/Vector.png'
import Logo1 from '../assets/Logo 1.png'
import Logo2 from '../assets/Logo 2.png'
import Logo3 from '../assets/Logo 3.png'
import Logo4 from '../assets/Logo 4.png'
import Logo5 from '../assets/Logo 5.png'


const Logo = () => {
  return (
    <div className='logo-pg'>
      <div>
        <p>Our Happy Clients</p>
      </div>
      <div className='logo-container'>
        <img className='img-1' src={Logos} alt="" />
        <img className='img-2' src={Vector} alt="" />
        <img className='img-3' src={Logo1} alt="" />
        <img className='img-4' src={Logo2} alt="" />
        <img className='img-5' src={Logo3} alt="" />
        <img className='img-6' src={Logo4} alt="" />
        <img className='img-7' src={Logo5} alt="" />
      </div>
    </div>
  )
}

export default Logo
