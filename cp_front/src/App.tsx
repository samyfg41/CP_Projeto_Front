import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom" 
import Cabecalho from './componentes/cabecalho/Cabecalho'
import Home from './pages/home/Home/Home'
import Contato from './pages/home/Contato/Contato'
import Footer from './componentes/Footer/Footer'
import Sobre from './pages/home/Sobre/Sobre'
import Destaque from './pages/home/Destaque/Destaque'


function App() {

  return (
    <>
    <div className="min-h-screen flex flex-col bg-[#d9d9d9]">
    <BrowserRouter>
    <Cabecalho />
    <main className="p-4">
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/destaque" element={<Destaque />}/>
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
    </main>
    </BrowserRouter>
    <Footer />
    </div>
    </>
  )
}

export default App
