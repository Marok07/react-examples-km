import { BrowserRouter, NavLink, Route, Routes, useParams } from "react-router-dom";
import UseMemoExample from "./components/useMemoExample";
//import Info from './components/Info';

import "./App.css";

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
                <NavLink to="/useMemo">UseMemo</NavLink>
                <NavLink to="/customer/Jani">Jani</NavLink>
            </header>

            <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/useMemo" element={<UseMemoExample/>}/>
            <Route path="/customer/:name" element={<Info/>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;