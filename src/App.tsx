import './App.css'
import Home from './components/Home/Home'
import TablaPedidos from './components/Pedidos/TablaPedidos'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Settings from './components/Settings/Settings'
import Profile from './components/Profile/Profile'

const App = () => {

  return (
    <>
      <BrowserRouter>
      <nav className="p-4 bg-indigo-600 text-white flex gap-4 shadow-lg">
        <Link to="/" className="hover:underline font-bold">Inicio</Link>
        <Link to="/settings" className="hover:underline font-bold">Configuración</Link>
        <Link to="/profile" className="hover:underline font-bold">Perfil</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      </BrowserRouter>
     
    </>
  )
}

export default App
