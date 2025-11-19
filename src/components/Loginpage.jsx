import React from "react";
import Frame74 from "../assets/Frame 74.png";
import "./Loginpage.css";

const Loginpage = () => {
  return (
    <div className="login-pg-content">
      <img src={Frame74} alt="" />
      <div className="form">
        <form action="">
          <div>
            <h2>Welcome back</h2>
          <p>kindly log in to continue using Radnon Media</p>
          </div>
          <div>
            <div className="forms">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              placeholder="Enter your email address"
            />
          </div>
          <div className="forms">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Enter your password"/>
          </div>

          <div className="below">
            <p>Remember this</p>
            <p className="forgot-password">forgot password?</p>
          </div>

          </div>
          <button className="login" type="submit">Login</button>

          <div className="login-bottom">
            <p>Already have an account?</p>
            <p className="login-login">login</p>
          </div>
        </form>
      </div>


    </div>
  );
};

export default Loginpage;
