
import './App.css'
import Navigacija from './Nav'
import Galvena from './pages/galvena'
import Katalogs from './pages/Katalogs'
import Kontakti from './pages/Kontakti'
import Pakalpojumi from './pages/Pakalpojumi'
import Virsraksts from './Virsraksts'
import {BrowserRouter,Routes,Route} from 'react-router-dom'


export default function App() {




  return (
    <>
      <BrowserRouter>
      <Virsraksts />
      <Navigacija/>
      
          <Routes>
            <Route path="/" element={<Galvena />} />
            <Route path="/services" element={<Pakalpojumi />} />
            <Route path="/catalog" element={<Katalogs />} />
            <Route path="/contacts" element={<Kontakti />} />
          </Routes>
      
      </BrowserRouter>

      
    </>
  )
}


