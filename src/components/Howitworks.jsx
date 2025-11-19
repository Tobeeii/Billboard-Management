import React from "react";
import "./Howitworks.css";
import Frame404 from "../assets/Frame 40 (4).png";
import Frame405 from "../assets/Frame 40 (5).png";
import Frame41 from "../assets/Frame 41.png";
import Frame411 from "../assets/Frame 41 (1).png";
import Image from '../assets/Image.png'

const Howitworks = () => {
  return (
    <div className="Howitworks-pg" id="Howitworks">
      <div className="work-content">
        <div className="work-top">
          <div className="work-top-upper">
            <h2>How It Works</h2>
            <p>
              Get started with our billboard management platform in four simple
              steps
            </p>
          </div>
          <div className="work-top-lower">
            <div className="work-top-lower-content">
              <img src={Frame404} alt="" />
              <h5>Browse Billboards</h5>
              <p>View locations, sizes, and pricing</p>
            </div>
            <div className="work-top-lower-content">
              <img src={Frame405} alt="" />
              <h5>Book & Pay</h5>
              <p>
                Secure your advertizing spot with a hazzle-free payment system
              </p>
            </div>
            <div className="work-top-lower-content">
              <img src={Frame41} alt="" />
              <h5>Upload artwork</h5>
              <p>Submit your advertisement for display</p>
            </div>
            <div className="work-top-lower-content">
              <img src={Frame411} alt="" />
              <h5>Register</h5>
              <p>Sign up for an account in minutes</p>
            </div>
          </div>
          <button className="work-top-button">Start your first booking</button>
        </div>
        <div className="work-bottom">
          <div className="work-bottom-upper">
            <h4>What our Users say</h4>
            <p>Real stories, Real impact</p>
          </div>
          <div className="work-bottom-lower">
            <div className="lower-content">
              <div className="lower-content-upper">
                <img src={Image} alt="" />
                <div className="upper-right">
                  <h5>Samantha Payne</h5>
                  <h6>CEO Advertiser</h6>
                </div>
              </div>
              <div>
                <p>Booking a billboard has never been this easy! The platform is intuitive, and the real-time availabilty feature saved me so much time.</p>
              </div>
            </div>
            <div className="lower-content">
              <div className="lower-content-upper">
                <img src={Image} alt="" />
                <div className="upper-right">
                  <h5>Samantha Payne</h5>
                  <h6>CEO Advertiser</h6>
                </div>
              </div>
              <div>
                <p>Booking a billboard has never been this easy! The platform is intuitive, and the real-time availabilty feature saved me so much time.</p>
              </div>
            </div>
            <div className="lower-content">
              <div className="lower-content-upper">
                <img src={Image} alt="" />
                <div className="upper-right">
                  <h5>Samantha Payne</h5>
                  <h6>CEO Advertiser</h6>
                </div>
              </div>
              <div>
                <p>Booking a billboard has never been this easy! The platform is intuitive, and the real-time availabilty feature saved me so much time.</p>
              </div>
            </div>
            <div className="lower-content">
              <div className="lower-content-upper">
                <img src={Image} alt="" />
                <div className="upper-right">
                  <h5>Samantha Payne</h5>
                  <h6>CEO Advertiser</h6>
                </div>
              </div>
              <div>
                <p>Booking a billboard has never been this easy! The platform is intuitive, and the real-time availabilty feature saved me so much time.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Howitworks;
