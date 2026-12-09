import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Home from "./pages/Home"
import Detalhes from "./pages/CountryDetails";

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pais/:alpha3Code" element={<Detalhes />} />
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App;
