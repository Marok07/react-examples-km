import { BrowserRouter, NavLink, Route, Routes, useParams } from "react-router-dom";
import UseMemoExample from "./components/useMemoExample";
import ReflexGame from "./components/ReflexGame";
//import Info from './components/Info';

import "./App.css";
import { Nav } from "react-bootstrap";

function Home(){
    return <main>HOME</main>;
}

function Info() {
  const { name } = useParams();
  return <h1>Hello, {name}!</h1>;
}

function App() {

    return (
        <BrowserRouter>
            <header>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/useMemo">useMemo</NavLink>
                <NavLink to="/customer/Jani">useParams</NavLink>
                <NavLink to="/reflex">reflex</NavLink>
            </header>

            <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/useMemo" element={<UseMemoExample/>}/>
            <Route path="/customer/:name" element={<Info/>} />
            <Route path="/reflex" element={<ReflexGame/>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default App;