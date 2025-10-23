import { Route, Routes } from "react-router";
import "./App.css";
import Rootlayout from "./components/layouts/Rootlayout";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Login from "./components/pages/Login";
import Signup from "./components/pages/Signup";
import Dashboard from "./components/pages/Dashboard";
import Error from "./components/pages/Error";

function App() {
  return (
    <>
      <Routes>
        <Route path={"/"} element={<Rootlayout/>}>
          <Route index element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="*" element={<Error/>} />
        </Route>

       </Routes>
    </>
  );
}

export default App;
