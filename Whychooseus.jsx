import React from "react";
import "./Whychooseus.css";
import Frame40 from '../assets/Frame 40.png'
import Frame401 from '../assets/Frame 40 (1).png'
import Frame402 from '../assets/Frame 40 (2).png'
import Frame403 from '../assets/Frame 40 (3).png'
const Whychooseus = () => {
  return (
    <div className="whychooseus-pg">
      <div className="whychooseus-pg-content">
        <div className="left-side">
          <button>WHY CHOOSE US</button>
          <p>Effortless Billboard Management, All in one place</p>
        </div>
        <div className="right-side">
          <div className="top">
            <div className="content">
              <img src={Frame40} alt="" />
              <h4>Seamless Booking</h4>
              <p>Browse and reserve billboards with just a few clicks</p>
            </div>
            <div className="content">
              <img src={Frame401} alt="" />
              <h4>Seamless Booking</h4>
              <p>Browse and reserve billboards with just a few clicks</p>
            </div>
          </div>
          <div className="bottom">
            <div className="content">
              <img src={Frame402} alt="" />
              <h4>Seamless Booking</h4>
              <p>Browse and reserve billboards with just a few clicks</p>
            </div>
            <div className="content">
              <img src={Frame403} alt="" />
              <h4>Seamless Booking</h4>
              <p>Browse and reserve billboards with just a few clicks</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Whychooseus;
