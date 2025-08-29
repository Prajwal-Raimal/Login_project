import { Route, Routes } from "react-router-dom";

import logo from "./logo.svg";
import "./App.css";

import Loginsignup from "./Login & Signup/Loginsignup";
import Welcome from "./Welcome/Welcome";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Loginsignup></Loginsignup>}></Route>
        <Route path="/Welcome" element={<Welcome></Welcome>}></Route>
      </Routes>
    </div>
  );
}

export default App;
