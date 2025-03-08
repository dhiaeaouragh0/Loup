import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"; // Navbar toujours affichée
import Layout from "./components/Layout"; // Ajout du Layout
import Home from "./pages/Home";
import Game from "./pages/Game";
import Roles from "./pages/Roles";
import Distribution from "./pages/Distribution";

export default function App() {
  return (
    <Router>
      <Layout> 
      <Navbar/> 
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game" element={<Game />} />
            <Route path="/roles" element={<Roles />} /> 
            <Route path="/distribution" element={<Distribution />} />
          </Routes>
      </Layout>
    </Router>
  );
}
