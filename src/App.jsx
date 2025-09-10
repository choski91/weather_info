import { useState } from "react";
import "./App.css";
import WeatherList from "./components/Main/WeatherList";

import Header from './components/Header/Header'
import Main from './components/Main/Main'
import Footer from './components/Footer/Footer'

function App() {


  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  )
}

export default App;
