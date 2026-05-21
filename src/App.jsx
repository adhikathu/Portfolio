import React from "react";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
// import Counter from "./components/Counter";
// import Data from "./components/Data";

import "./App.css";

function App(){
return(
  <>
  <Home/>
  <About/>
  <Education/>
  <Skills/>
  <Project/>
  <Contact/> 
  <Navbar/>
  <Footer/>
  {/* <Counter/>
  <Data/>
  {/* <Showdata/> */}
  </>


)
}
export default App;