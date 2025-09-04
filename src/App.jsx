// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";
import Curious from "./component/Curious";
import Icon from "./component/Icon";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Header from "./components/Header";
// import SideBar from "./components/SideBar";
// import Footer from "./components/Footer";
// import Main from "./components/Main";
// import BackToTop from "./components/BackToTop";

function App() {
 

  return (
    <>
  
  <div className="backgroundcolor overflow-hidden">

    <div className="text-center space-y-2 pt-5">
  <h4 className="text-purple-600 text-xl  tracking-wide ">
    Salasar Tech
  </h4>
  <h1 className="text-6xl font-semibold text-gray-900 ">
    Got a startup Idea!
  </h1>
  <h4 className="text-2xl text-gray-700">
    Let's Turn It Into Reality.
  </h4>
</div>


  
     <Icon></Icon>

     <div className="relative " >
    <img  src='/figma/frame.png' className="absolute left-[22%] top-[2rem] w-[15rem] h-[8rem]"/> 
  <img  src='/figma/frame.png' className="absolute right-[22%] top-[2rem] w-[15rem] h-[8rem]"/>
     <Curious></Curious>
     </div>

  </div>
   

     </>
  )
}

export default App;
