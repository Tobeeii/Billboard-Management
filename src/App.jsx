import React from "react";
import "./App.css";
import Header from "./components/Header";
import Homepage from "./components/Homepage";
import Logo from "./components/Logo";
import Loginpage from "./components/Loginpage";
import Featuredpage from "./components/Featuredpage";
import Whychooseus from "./components/Whychooseus";
import Howitworks from "./components/Howitworks";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div className="App-pg">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Homepage />
              <Logo />
              <Featuredpage />
              <Whychooseus />
              <Howitworks />
            </>
          }
        />
        <Route path="/login" element={<Loginpage />} />
      </Routes>
    </div>
  );
};

export default App;
